/*
  StartModal
  Description: Shows on first page load per session. Captures guests and nights (or check-in/out). Saves to ReservationContext and localStorage.
  Appears only once per session; Tailwind styled.
*/
import React, { useEffect, useState } from "react";
import { useReservation } from "@/contexts/ReservationContext";

const SESSION_KEY = "startModalSeen";

export const StartModal: React.FC = () => {
  const { setGuestCount, setRange } = useReservation();
  const [open, setOpen] = useState(false);
  const [guests, setGuests] = useState(2);
  const [nights, setNights] = useState(1);
  const [checkIn, setCheckIn] = useState<string>("");
  const [checkOut, setCheckOut] = useState<string>("");

  useEffect(() => {
    if (!sessionStorage.getItem(SESSION_KEY)) setOpen(true);
  }, []);

  if (!open) return null;

  const apply = () => {
    const start = checkIn ? new Date(checkIn) : new Date();
    const end = checkOut ? new Date(checkOut) : new Date(start.getTime() + nights * 86400000);
    setRange(start, end);
    setGuestCount(guests);
    sessionStorage.setItem(SESSION_KEY, "1");
    setOpen(false);
  };

  const skip = () => {
    const start = new Date();
    const end = new Date(start.getTime() + 86400000);
    setRange(start, end);
    setGuestCount(2);
    sessionStorage.setItem(SESSION_KEY, "1");
    setOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[200] bg-black/70 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-lg p-8 border border-black/10">
        <h2 className="text-2xl font-light uppercase tracking-[0.15em] mb-6">Rozpocznij rezerwację</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <label className="text-sm uppercase tracking-wider">
            Zameldowanie
            <input type="date" className="mt-2 w-full border border-black/10 p-3" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
          </label>
          <label className="text-sm uppercase tracking-wider">
            Wymeldowanie
            <input type="date" className="mt-2 w-full border border-black/10 p-3" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
          </label>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <label className="text-sm uppercase tracking-wider">
            Goście
            <input type="number" min={1} className="mt-2 w-full border border-black/10 p-3" value={guests} onChange={(e) => setGuests(parseInt(e.target.value || "1", 10))} />
          </label>
          <label className="text-sm uppercase tracking-wider">
            Liczba nocy
            <input type="number" min={1} className="mt-2 w-full border border-black/10 p-3" value={nights} onChange={(e) => setNights(parseInt(e.target.value || "1", 10))} />
          </label>
        </div>
        <div className="flex gap-3">
          <button onClick={apply} className="flex-1 bg-black text-white px-6 py-3 text-sm uppercase tracking-wider">Potwierdź</button>
          <button onClick={skip} className="flex-1 bg-white border border-black/10 px-6 py-3 text-sm uppercase tracking-wider">Pomiń</button>
        </div>
      </div>
    </div>
  );
};
