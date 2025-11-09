/*
  iCal helper
  Description: Minimal ICS parser extracting DTSTART and DTEND ranges.
*/
export function parseICS(text: string): { start: Date; end: Date }[] {
  const lines = text.split(/\r?\n/);
  const events: { start: Date | null; end: Date | null }[] = [];
  let current: { start: Date | null; end: Date | null } | null = null;
  for (const line of lines) {
    if (line.startsWith('BEGIN:VEVENT')) current = { start: null, end: null };
    if (line.startsWith('DTSTART')) {
      const val = line.split(':')[1]?.trim();
      if (current && val) current.start = parseICalDate(val);
    }
    if (line.startsWith('DTEND')) {
      const val = line.split(':')[1]?.trim();
      if (current && val) current.end = parseICalDate(val);
    }
    if (line.startsWith('END:VEVENT') && current) {
      if (current.start && current.end) events.push({ start: current.start, end: current.end });
      current = null;
    }
  }
  return events as { start: Date; end: Date }[];
}

function parseICalDate(s: string): Date {
  // Supports YYYYMMDD or YYYYMMDDTHHMMSSZ
  if (/^\d{8}$/.test(s)) {
    const y = Number(s.slice(0,4));
    const m = Number(s.slice(4,6)) - 1;
    const d = Number(s.slice(6,8));
    return new Date(Date.UTC(y, m, d));
  }
  return new Date(s);
}
