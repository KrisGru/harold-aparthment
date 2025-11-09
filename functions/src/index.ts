/*
  Firebase Cloud Functions
  Endpoints:
  - createCheckoutSession: verifies availability, creates Stripe Checkout Session
  - stripeWebhook: handles Stripe events, writes Firestore records
  - importICal: fetches iCal from admin settings, stores external bookings
  Required ENV (server):
  - FIREBASE_PROJECT_ID, FIREBASE_PRIVATE_KEY, FIREBASE_CLIENT_EMAIL
  - STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, STRIPE_PUBLISHABLE_KEY
*/
import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';
import Stripe from 'stripe';
import fetch from 'node-fetch';
import { ICalExpander } from 'ical-expander';

try {
  if (!admin.apps.length) {
    admin.initializeApp();
  }
} catch {}

const db = admin.firestore();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, { apiVersion: '2024-11-20.acacia' });

function normalizeDate(d: Date) {
  const n = new Date(d);
  n.setHours(0,0,0,0);
  return n;
}

function isOverlap(a: {start: Date, end: Date}, b: {start: Date, end: Date}) {
  const aS = normalizeDate(a.start).getTime();
  const aE = normalizeDate(a.end).getTime();
  const bS = normalizeDate(b.start).getTime();
  const bE = normalizeDate(b.end).getTime();
  return aS < bE && bS < aE;
}

async function isAvailable(apartmentId: string, start: Date, end: Date): Promise<boolean> {
  // Check internal reservations
  const resSnap = await db.collection(`apartments/${apartmentId}/reservations`).get();
  const ranges = resSnap.docs.map((d) => d.data()).map((r: any) => ({
    start: new Date(r.startDate),
    end: new Date(r.endDate),
    status: r.status,
  }));
  if (ranges.some((r) => (r.status === 'confirmed' || r.status === 'pending') && isOverlap({start, end}, r))) return false;

  // Check external bookings
  const extSnap = await db.collection(`apartments/${apartmentId}/externalBookings`).get();
  const ext = extSnap.docs.map((d) => d.data()).map((r: any) => ({ start: new Date(r.start), end: new Date(r.end) }));
  if (ext.some((r) => isOverlap({start, end}, r))) return false;

  return true;
}

export const createCheckoutSession = functions.https.onRequest(async (req, res) => {
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(204).send('');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const { apartmentId, startDate, endDate, guestCount, extras, priceHint } = req.body || {};
    if (!apartmentId || !startDate || !endDate) return res.status(400).json({ error: 'Missing fields' });

    const start = new Date(startDate);
    const end = new Date(endDate);

    const available = await isAvailable(apartmentId, start, end);
    if (!available) return res.status(409).json({ error: 'Not available' });

    const nights = Math.max(1, Math.ceil((normalizeDate(end).getTime() - normalizeDate(start).getTime()) / (86400000)));
    const price = Math.max(1, Number(priceHint || 1));

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: 'pln',
            product_data: { name: `Rezerwacja ${apartmentId} (${nights} nocy)` },
            unit_amount: Math.round(price * 100),
          },
        },
      ],
      metadata: {
        apartmentId,
        startDate,
        endDate,
        guestCount: String(guestCount || 1),
      },
      success_url: `${req.headers.origin || 'http://localhost:5173'}/?success=1&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.origin || 'http://localhost:5173'}/?canceled=1`,
    });

    // Create a pending reservation lock
    const ref = db.collection(`apartments/${apartmentId}/reservations`).doc();
    await ref.set({
      startDate,
      endDate,
      guestCount: guestCount || 1,
      status: 'pending',
      stripeSessionId: session.id,
      source: 'site',
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
      price: price,
      extras: extras || {},
    });

    return res.json({ url: session.url });
  } catch (e: any) {
    return res.status(500).json({ error: e?.message || 'Server error' });
  }
});

export const stripeWebhook = functions.https.onRequest(async (req, res) => {
  const sig = req.headers['stripe-signature'] as string;
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(req.rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET as string);
  } catch (err: any) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;
      const { apartmentId, startDate, endDate } = session.metadata || {};
      if (apartmentId && startDate && endDate) {
        const snap = await db
          .collection(`apartments/${apartmentId}/reservations`)
          .where('stripeSessionId', '==', session.id)
          .limit(1)
          .get();
        if (!snap.empty) {
          await snap.docs[0].ref.update({ status: 'confirmed', updatedAt: admin.firestore.FieldValue.serverTimestamp() });
        }
      }
    }

    if (event.type === 'checkout.session.expired' || event.type === 'checkout.session.async_payment_failed') {
      const session = event.data.object as Stripe.Checkout.Session;
      const snap = await db.collectionGroup('reservations').where('stripeSessionId', '==', session.id).limit(1).get();
      if (!snap.empty) {
        await snap.docs[0].ref.update({ status: 'failed', updatedAt: admin.firestore.FieldValue.serverTimestamp() });
      }
    }

    return res.json({ received: true });
  } catch (e: any) {
    return res.status(500).json({ error: e?.message || 'Webhook handler error' });
  }
});

export const saveApartmentSettings = functions.https.onRequest(async (req, res) => {
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(204).send('');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const { apartmentId, airbnbICalUrl, bookingICalUrl, minStay, basePrice } = req.body || {};
    if (!apartmentId) return res.status(400).json({ error: 'Missing apartmentId' });
    const ref = db.doc(`apartments/${apartmentId}/settings/main`);
    await ref.set({
      airbnbICalUrl: airbnbICalUrl || null,
      bookingICalUrl: bookingICalUrl || null,
      minStay: minStay ?? 2,
      basePrice: basePrice ?? null,
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    }, { merge: true });
    return res.json({ ok: true });
  } catch (e: any) {
    return res.status(500).json({ error: e?.message || 'Save settings error' });
  }
});

export const importICal = functions.https.onRequest(async (req, res) => {
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(204).send('');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { apartmentId } = req.body || {};
    if (!apartmentId) return res.status(400).json({ error: 'Missing apartmentId' });

    const settingsDoc = await db.doc(`apartments/${apartmentId}/settings/main`).get();
    const { airbnbICalUrl, bookingICalUrl } = (settingsDoc.exists ? settingsDoc.data() : {}) as any;

    const urls = [airbnbICalUrl, bookingICalUrl].filter(Boolean) as string[];
    const ranges: { start: string; end: string }[] = [];

    for (const url of urls) {
      const resp = await fetch(url);
      if (!resp.ok) continue;
      const icsText = await resp.text();
      const expander = new ICalExpander({ ics: icsText, maxIterations: 1000 });
      const windowStart = new Date('2000-01-01');
      const windowEnd = new Date('2100-01-01');
      const { events, occurrences } = expander.between(windowStart, windowEnd);
      events.forEach((ev: any) => {
        if (ev.startDate && ev.endDate) {
          ranges.push({ start: ev.startDate.toJSDate().toISOString(), end: ev.endDate.toJSDate().toISOString() });
        }
      });
      occurrences.forEach((occ: any) => {
        ranges.push({ start: occ.startDate.toJSDate().toISOString(), end: occ.endDate.toJSDate().toISOString() });
      });
    }

    const merged = mergeRangesServer(ranges.map(r => ({ start: new Date(r.start), end: new Date(r.end) }))).map(r => ({ start: r.start.toISOString(), end: r.end.toISOString() }));

    const batch = db.batch();
    const col = db.collection(`apartments/${apartmentId}/externalBookings`);
    const existing = await col.get();
    existing.forEach((d) => batch.delete(d.ref));
    merged.forEach((r) => batch.set(col.doc(), r));
    await batch.commit();

    await db.collection(`apartments/${apartmentId}/syncLogs`).add({
      at: admin.firestore.FieldValue.serverTimestamp(),
      count: merged.length,
    });

    return res.json({ imported: merged.length, ranges: merged });
  } catch (e: any) {
    return res.status(500).json({ error: e?.message || 'Import error' });
  }
});

function mergeRangesServer(ranges: { start: Date; end: Date }[]) {
  if (!ranges.length) return [] as { start: Date; end: Date }[];
  const sorted = [...ranges].sort((a, b) => normalizeDate(a.start).getTime() - normalizeDate(b.start).getTime());
  const out: { start: Date; end: Date }[] = [];
  let cur = { ...sorted[0] };
  for (let i = 1; i < sorted.length; i++) {
    const r = sorted[i];
    if (normalizeDate(cur.start).getTime() < normalizeDate(r.end).getTime() && normalizeDate(r.start).getTime() < normalizeDate(cur.end).getTime()) {
      cur.end = new Date(Math.max(cur.end.getTime(), r.end.getTime()));
    } else {
      out.push(cur);
      cur = { ...r };
    }
  }
  out.push(cur);
  return out;
}

export const upsertPricingRule = functions.https.onRequest(async (req, res) => {
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Access-Control-Allow-Methods', 'POST, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(204).send('');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const { apartmentId, startDate, endDate, basePrice, minStay } = req.body || {};
    if (!apartmentId || !startDate || !endDate || !basePrice) return res.status(400).json({ error: 'Missing fields' });
    const col = db.collection(`apartments/${apartmentId}/pricingRules`);
    const doc = col.doc();
    await doc.set({ startDate, endDate, basePrice: Number(basePrice), minStay: minStay ?? 2, createdAt: admin.firestore.FieldValue.serverTimestamp() });
    return res.json({ ok: true, id: doc.id });
  } catch (e: any) {
    return res.status(500).json({ error: e?.message || 'Save pricing rule error' });
  }
});
