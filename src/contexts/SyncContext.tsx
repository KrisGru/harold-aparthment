/*
  SyncContext
  Description: Manages per-apartment iCal settings and synchronization with Cloud Functions. Caches merged bookings.
  Required ENV (client): VITE_FUNCTIONS_BASE_URL
  Usage: <SyncProvider> -> useSync()
*/
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type DateRange = { start: string; end: string };

type Urls = { airbnb: string | null; booking: string | null };

type SyncState = {
  urlsByApartment: Record<string, Urls>;
  lastSyncAtByApartment: Record<string, string | null>;
  syncError: string | null;
  externalBookings: Record<string, DateRange[]>; // key: apartmentId
};

type SyncContextValue = SyncState & {
  setApartmentICalUrls: (apartmentId: string, urls: Partial<Urls>) => Promise<void>;
  syncNow: (apartmentId: string) => Promise<void>;
};

const URLS_KEY = "adminICalSettingsByApartment";
const BOOKINGS_KEY = "externalBookings";
const FUNC_BASE = import.meta.env.VITE_FUNCTIONS_BASE_URL as string | undefined;

const SyncContext = createContext<SyncContextValue | undefined>(undefined);

export const SyncProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<SyncState>({
    urlsByApartment: {},
    lastSyncAtByApartment: {},
    syncError: null,
    externalBookings: {},
  });

  // Load from localStorage
  useEffect(() => {
    try {
      const rawUrls = localStorage.getItem(URLS_KEY);
      const rawBookings = localStorage.getItem(BOOKINGS_KEY);
      if (rawUrls) setState((s) => ({ ...s, urlsByApartment: JSON.parse(rawUrls) }));
      if (rawBookings) setState((s) => ({ ...s, externalBookings: JSON.parse(rawBookings) }));
    } catch {}
  }, []);

  // Persist
  useEffect(() => {
    try {
      localStorage.setItem(URLS_KEY, JSON.stringify(state.urlsByApartment));
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(state.externalBookings));
    } catch {}
  }, [state.urlsByApartment, state.externalBookings]);

  // Hourly background sync
  useEffect(() => {
    if (!FUNC_BASE) return;
    const timer = setInterval(() => {
      const ids = Object.keys(state.urlsByApartment);
      ids.forEach((id) => {
        const urls = state.urlsByApartment[id];
        if (urls?.airbnb || urls?.booking) {
          void syncNowImpl(id);
        }
      });
    }, 60 * 60 * 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.urlsByApartment]);

  const saveSettingsImpl = async (apartmentId: string) => {
    if (!FUNC_BASE) return;
    const urls = state.urlsByApartment[apartmentId] || { airbnb: null, booking: null };
    await fetch(`${FUNC_BASE}/saveApartmentSettings`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ apartmentId, airbnbICalUrl: urls.airbnb, bookingICalUrl: urls.booking }),
    });
  };

  const syncNowImpl = async (apartmentId: string) => {
    if (!FUNC_BASE) {
      setState((s) => ({ ...s, syncError: "Brak konfiguracji funkcji (VITE_FUNCTIONS_BASE_URL)" }));
      return;
    }
    const urls = state.urlsByApartment[apartmentId];
    if (!urls || (!urls.airbnb && !urls.booking)) {
      setState((s) => ({ ...s, syncError: "Brak skonfigurowanych źródeł iCal" }));
      return;
    }
    const resp = await fetch(`${FUNC_BASE}/importICal`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ apartmentId }),
    });
    if (!resp.ok) {
      setState((s) => ({ ...s, syncError: `Błąd synchronizacji: ${resp.status}` }));
      return;
    }
    const data = await resp.json();
    setState((s) => ({
      ...s,
      externalBookings: { ...s.externalBookings, [apartmentId]: data.ranges || [] },
      lastSyncAtByApartment: { ...s.lastSyncAtByApartment, [apartmentId]: new Date().toISOString() },
      syncError: null,
    }));
  };

  const value = useMemo<SyncContextValue>(() => ({
    ...state,
    setApartmentICalUrls: async (apartmentId, urls) => {
      setState((s) => ({
        ...s,
        urlsByApartment: {
          ...s.urlsByApartment,
          [apartmentId]: {
            airbnb: urls.airbnb ?? s.urlsByApartment[apartmentId]?.airbnb ?? null,
            booking: urls.booking ?? s.urlsByApartment[apartmentId]?.booking ?? null,
          },
        },
      }));
      await saveSettingsImpl(apartmentId);
    },
    syncNow: async (apartmentId: string) => {
      await syncNowImpl(apartmentId);
    },
  }), [state]);

  return <SyncContext.Provider value={value}>{children}</SyncContext.Provider>;
};

export const useSync = () => {
  const ctx = useContext(SyncContext);
  if (!ctx) throw new Error("useSync must be used within SyncProvider");
  return ctx;
};
