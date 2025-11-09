/*
  iCal utils (client)
  Description: Helper to parse ICS using ical-expander if needed on client.
  Note: Prefer using Cloud Function importICal for parsing to avoid CORS and heavy parsing on client.
*/
export type ICalRange = { start: string; end: string };
