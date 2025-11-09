# Booking & Payments (React + Firebase + Stripe)

Overview: Client-side booking UI with entry modal, reusable availability calendar, admin iCal sync settings, and Firebase Cloud Functions for Stripe checkout and iCal import.

Frontend (React)
- Contexts: ReservationContext, SyncContext
- Components: EntryModal, AvailabilityCalendar
- Pages: AdminPage (env-based login, iCal settings, sync button)
- Utils: dateConflicts (with tests), checkout

ENV (client)
- VITE_ADMIN_EMAIL, VITE_ADMIN_PASSWORD
- VITE_FUNCTIONS_BASE_URL (e.g. https://us-central1-YOUR_PROJECT.cloudfunctions.net)

Cloud Functions (Node)
- createCheckoutSession: POST -> { apartmentId, startDate, endDate, guestCount, extras, priceHint } -> { url }
- stripeWebhook: Stripe webhook endpoint
- saveApartmentSettings: POST -> { apartmentId, airbnbICalUrl, bookingICalUrl, minStay?, basePrice? }
- upsertPricingRule: POST -> { apartmentId, startDate, endDate, basePrice, minStay? }
- importICal: POST -> { apartmentId } -> { imported, ranges }

ENV (server)
- STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, STRIPE_PUBLISHABLE_KEY
- FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY

Firestore schema
- apartments/{apartmentId}/reservations/{reservationId}
- apartments/{apartmentId}/externalBookings/{extId}
- apartments/{apartmentId}/syncLogs/{logId}
- admins/{adminId}/settings

Deploy
1) Firebase init (Functions + Firestore)
2) cd functions && npm i && npm run build
3) firebase deploy --only functions
4) Set client env VITE_FUNCTIONS_BASE_URL and restart

Tests
- npm i -D vitest
- npx vitest run

iCal URLs
- Set in /admin -> Overview tab -> Save -> Synchronize now
