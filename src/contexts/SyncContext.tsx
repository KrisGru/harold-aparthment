/*
  SyncContext
  Description: Manages external synchronization state (iCal URLs, last sync, sync errors) and imported external bookings.
  Required ENV (client): none
  Usage: Wrap parts of app that need sync state with <SyncProvider>. Use useSync() for status and actions.
*/
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type DateRange = { start: string; end: string };

type SyncState = {
  airbnbICalUrl: string | null;
  bookingICalUrl: string | null;
  lastSyncAt: string | null;
  syncError: string | null;
  externalBookings: Record<string, DateRange[]>; // key: apartmentId
};

type SyncContextValue = SyncState & {
  setICalUrls: (urls: { airbnb?: string | null; booking?: string | null }) => void;
  syncNow: (apartmentId: string) => Promise<void>;
};

const STORAGE_KEY = "adminICalSettings";
const BOOKINGS_KEY = "externalBookings";

const SyncContext = createContext<SyncContextValue | undefined>(undefined);

export const SyncProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<SyncState>({
    airbnbICalUrl: null,
    bookingICalUrl: null,
    lastSyncAt: null,
    syncError: null,
    externalBookings: {},
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const rawBookings = localStorage.getItem(BOOKINGS_KEY);
      if (raw) {
        const s = JSON.parse(raw);
        setState((prev) => ({
          ...prev,
          airbnbICalUrl: s.airbnbICalUrl ?? null,
          bookingICalUrl: s.bookingICalUrl ?? null,
          lastSyncAt: s.lastSyncAt ?? null,
        }));
      }
      if (rawBookings) {
        setState((prev) => ({ ...prev, externalBookings: JSON.parse(rawBookings) }));
      }
    } catch {}
  }, []);

  useEffect(() => {
    try {
      const { airbnbICalUrl, bookingICalUrl, lastSyncAt } = state;
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ airbnbICalUrl, bookingICalUrl, lastSyncAt }));
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(state.externalBookings));
    } catch {}
  }, [state.airbnbICalUrl, state.bookingICalUrl, state.lastSyncAt, state.externalBookings]);

  const value = useMemo<SyncContextValue>(() => ({
    ...state,
    setICalUrls: (urls) =>
      setState((s) => ({
        ...s,
        airbnbICalUrl: urls.airbnb ?? s.airbnbICalUrl,
        bookingICalUrl: urls.booking ?? s.bookingICalUrl,
      })),
    syncNow: async (apartmentId: string) => {
      // This stub simulates an import and records a sync timestamp.
      if (!state.airbnbICalUrl && !state.bookingICalUrl) {
        setState((s) => ({ ...s, syncError: "Brak skonfigurowanych źródeł iCal" }));
        return;
      }
      // In production, call a Cloud Function importICal and update externalBookings by apartmentId
      const now = new Date().toISOString();
      setState((s) => ({ ...s, lastSyncAt: now, syncError: null }));
    },
  }), [state]);

  return <SyncContext.Provider value={value}>{children}</SyncContext.Provider>;
};

export const useSync = () => {
  const ctx = useContext(SyncContext);
  if (!ctx) throw new Error("useSync must be used within SyncProvider");
  return ctx;
};
