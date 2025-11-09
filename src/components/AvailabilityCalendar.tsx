/*
  AvailabilityCalendar
  Description: Reusable calendar displaying availability (available, booked, pending, sync error) and range selection.
  Required ENV (client): none
  Usage: <AvailabilityCalendar apartmentId="id" mode="view|book" onRangeChange={(s,e)=>{}} staticBookedDates={[Date,...]} />
*/
import React, { useMemo } from "react";
import { Calendar } from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { useSync } from "@/contexts/SyncContext";
import { isDateInRanges, normalizeDate, rangesFromDates } from "@/utils/dateConflicts";

export type AvailabilityCalendarProps = {
  apartmentId: string;
  mode: "view" | "book";
  value?: [Date | null, Date | null] | null;
  onRangeChange?: (start: Date | null, end: Date | null) => void;
  staticBookedDates?: Date[];
  pendingRanges?: { start: Date; end: Date }[];
};

export const AvailabilityCalendar: React.FC<AvailabilityCalendarProps> = ({
  apartmentId,
  mode,
  value,
  onRangeChange,
  staticBookedDates = [],
  pendingRanges = [],
}) => {
  const { externalBookings, syncError, lastSyncAt } = useSync();

  const externalRanges = useMemo(() => {
    const raw = externalBookings[apartmentId] || [];
    return raw.map((r) => ({ start: new Date(r.start), end: new Date(r.end) }));
  }, [externalBookings, apartmentId]);

  const staticRanges = useMemo(() => rangesFromDates(staticBookedDates), [staticBookedDates]);

  const tileDisabled = ({ date }: { date: Date }) => {
    if (mode === "view") return false;
    const d = normalizeDate(date);
    if (isDateInRanges(d, staticRanges)) return true;
    if (isDateInRanges(d, externalRanges)) return true;
    if (isDateInRanges(d, pendingRanges)) return true;
    return false;
  };

  const tileClassName = ({ date }: { date: Date }) => {
    const d = normalizeDate(date);
    if (isDateInRanges(d, staticRanges)) return "booked-date";
    if (isDateInRanges(d, externalRanges)) return "booked-date";
    if (isDateInRanges(d, pendingRanges)) return "pending-date";
    return "";
  };

  const onChange = (val: any) => {
    if (!onRangeChange) return;
    if (Array.isArray(val)) {
      const [s, e] = val;
      onRangeChange(s ?? null, e ?? null);
    } else {
      onRangeChange(val ?? null, null);
    }
  };

  return (
    <div>
      {(!lastSyncAt || syncError) && (
        <div className="mb-3 p-3 border border-red-300 bg-red-50 text-red-700 text-xs uppercase tracking-wider">
          Brak synchronizacji – skontaktuj się telefonicznie: +48 XXX XXX XXX lub wyślij e-mail: rezerwacje@twojadomena.pl
        </div>
      )}
      <Calendar
        selectRange={mode === "book"}
        className="apartment-calendar"
        tileDisabled={tileDisabled}
        tileClassName={tileClassName}
        onChange={onChange}
        value={value as any}
      />
      <div className="flex items-center gap-3 text-xs text-black/60 mt-3">
        <span className="inline-block w-3 h-3 bg-red-400/60"></span> Zajęte
        <span className="inline-block w-3 h-3 bg-yellow-400/60"></span> Oczekujące
      </div>
    </div>
  );
};
