/*
  dateConflicts utils
  Description: Helpers for working with date ranges and conflict detection.
  Required ENV: none
*/

export type DateRange = { start: Date; end: Date };

export function normalizeDate(d: Date | null): Date {
  const date = d ? new Date(d) : new Date();
  date.setHours(0, 0, 0, 0);
  return date;
}

export function isRangeOverlapping(a: DateRange, b: DateRange): boolean {
  const aStart = normalizeDate(a.start).getTime();
  const aEnd = normalizeDate(a.end).getTime();
  const bStart = normalizeDate(b.start).getTime();
  const bEnd = normalizeDate(b.end).getTime();
  return aStart < bEnd && bStart < aEnd;
}

export function isDateInRanges(date: Date, ranges: DateRange[]): boolean {
  const t = normalizeDate(date).getTime();
  return ranges.some((r) => t >= normalizeDate(r.start).getTime() && t < normalizeDate(r.end).getTime());
}

export function mergeRanges(ranges: DateRange[]): DateRange[] {
  if (ranges.length === 0) return [];
  const sorted = [...ranges].sort((a, b) => normalizeDate(a.start).getTime() - normalizeDate(b.start).getTime());
  const result: DateRange[] = [];
  let current = { ...sorted[0] };
  for (let i = 1; i < sorted.length; i++) {
    const r = sorted[i];
    if (isRangeOverlapping(current, r) || normalizeDate(current.end).getTime() === normalizeDate(r.start).getTime()) {
      current.end = new Date(Math.max(normalizeDate(current.end).getTime(), normalizeDate(r.end).getTime()));
    } else {
      result.push(current);
      current = { ...r };
    }
  }
  result.push(current);
  return result;
}

export function rangesFromDates(dates: Date[]): DateRange[] {
  const normalized = dates.map((d) => normalizeDate(d).getTime()).sort((a, b) => a - b);
  const ranges: DateRange[] = [];
  for (let i = 0; i < normalized.length; i++) {
    const start = normalized[i];
    let end = start + 24 * 60 * 60 * 1000;
    while (i + 1 < normalized.length && normalized[i + 1] === end) {
      i++;
      end += 24 * 60 * 60 * 1000;
    }
    ranges.push({ start: new Date(start), end: new Date(end) });
  }
  return ranges;
}
