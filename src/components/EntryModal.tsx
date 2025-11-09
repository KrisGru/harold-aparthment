/*
  EntryModal
  Description: First-visit modal to capture arrival, departure or length, and guest count. Saves to ReservationContext and localStorage.
  Required ENV (client): none
  Usage: Render once at app level; it auto-hides after confirm/skip.
*/
import React, { useEffect, useState } from "react";
import { useReservation } from "@/contexts/ReservationContext";

const FIRST_VISIT_KEY = "entryModalSeen";

export const EntryModal: React.FC = () => {
  const { setRange, setGuestCount, startDate, endDate, guestCount } = useReservation();
  const [open, setOpen] = useState(false);
  const [localStart, setLocalStart] = useState<string>("");
  const [localEnd, setLocalEnd] = useState<string>("");
  const [localGuests, setLocalGuests] = useState<number>(guestCount || 2);

  useEffect(() => {
    const seen = localStorage.getItem(FIRST_VISIT_KEY);
    if (!seen) setOpen(true);
  }, []);

  useEffect(() => {
    if (startDate) setLocalStart(startDate.toISOString().slice(0, 10));
    if (endDate) setLocalEnd(endDate.toISOString().slice(0, 10));
  }, [startDate, endDate]);

  if (!open) return null;

  const onConfirm = () => {
    const s = localStart ? new Date(localStart) : new Date();
    const e = localEnd ? new Date(localEnd) : new Date(s.getTime() + 24 * 60 * 60 * 1000);
    setRange(s, e);
    setGuestCount(localGuests || 2);
    localStorage.setItem(FIRST_VISIT_KEY, "1");
    setOpen(false);
  };

  const onSkip = () => {
    const today = new Date();
    const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);
    setRange(today, tomorrow);
    setGuestCount(2);
    localStorage.setItem(FIRST_VISIT_KEY, "1");
    setOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[200] bg-black/70 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-lg p-8 border border-black/10">
        <h2 className="text-2xl font-light uppercase tracking-[0.15em] mb-6">Wybierz termin</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <label className="text-sm uppercase tracking-wider">
            Przyjazd
            <input
              type="date"
              className="mt-2 w-full border border-black/10 p-3"
              value={localStart}
              onChange={(e) => setLocalStart(e.target.value)}
            />
          </label>
          <label className="text-sm uppercase tracking-wider">
            Wyjazd
            <input
              type="date"
              className="mt-2 w-full border border-black/10 p-3"
              value={localEnd}
              onChange={(e) => setLocalEnd(e.target.value)}
            />
          </label>
        </div>
        <div className="mb-6">
          <label className="text-sm uppercase tracking-wider">
            Liczba gości
            <input
              type="number"
              min={1}
              className="mt-2 w-full border border-black/10 p-3"
              value={localGuests}
              onChange={(e) => setLocalGuests(parseInt(e.target.value || "1", 10))}
            />
          </label>
        </div>
        <div className="flex gap-3">
          <button onClick={onConfirm} className="flex-1 bg-black text-white px-6 py-3 text-sm uppercase tracking-wider">
            Potwierdź
          </button>
          <button onClick={onSkip} className="flex-1 bg-white border border-black/10 px-6 py-3 text-sm uppercase tracking-wider">
            Pomiń
          </button>
        </div>
      </div>
    </div>
  );
};
