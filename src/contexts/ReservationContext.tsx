/*
  ReservationContext
  Description: Global reservation state (arrival, departure, guests) with localStorage persistence and helpers.
  Required ENV (client): none
  Usage: Wrap app with <ReservationProvider>. Use useReservation() to access and update state.
*/
import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type ReservationState = {
  startDate: Date | null;
  endDate: Date | null;
  guestCount: number;
};

export type ReservationContextValue = ReservationState & {
  setStartDate: (date: Date | null) => void;
  setEndDate: (date: Date | null) => void;
  setGuestCount: (count: number) => void;
  setRange: (start: Date | null, end: Date | null) => void;
  reset: () => void;
  initializedFromStorage: boolean;
};

const defaultState: ReservationState = {
  startDate: null,
  endDate: null,
  guestCount: 2,
};

const STORAGE_KEY = "reservationPreferences";

const ReservationContext = createContext<ReservationContextValue | undefined>(undefined);

function normalizeDate(date: Date | null): Date | null {
  if (!date) return null;
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

export const ReservationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<ReservationState>(defaultState);
  const [initializedFromStorage, setInitializedFromStorage] = useState(false);

  // Initialize from localStorage if present
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setState({
          startDate: parsed.startDate ? normalizeDate(new Date(parsed.startDate)) : null,
          endDate: parsed.endDate ? normalizeDate(new Date(parsed.endDate)) : null,
          guestCount: typeof parsed.guestCount === "number" ? parsed.guestCount : 2,
        });
      }
    } catch {}
    setInitializedFromStorage(true);
  }, []);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          startDate: state.startDate ? state.startDate.toISOString() : null,
          endDate: state.endDate ? state.endDate.toISOString() : null,
          guestCount: state.guestCount,
        })
      );
    } catch {}
  }, [state]);

  const value = useMemo<ReservationContextValue>(() => ({
    ...state,
    setStartDate: (date) => setState((s) => ({ ...s, startDate: normalizeDate(date) })),
    setEndDate: (date) => setState((s) => ({ ...s, endDate: normalizeDate(date) })),
    setGuestCount: (count) => setState((s) => ({ ...s, guestCount: Math.max(1, count) })),
    setRange: (start, end) => setState((s) => ({ ...s, startDate: normalizeDate(start), endDate: normalizeDate(end) })),
    reset: () => setState(defaultState),
    initializedFromStorage,
  }), [state, initializedFromStorage]);

  return <ReservationContext.Provider value={value}>{children}</ReservationContext.Provider>;
};

export const useReservation = (): ReservationContextValue => {
  const ctx = useContext(ReservationContext);
  if (!ctx) throw new Error("useReservation must be used within ReservationProvider");
  return ctx;
};
