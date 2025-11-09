/*
  Tests: dateConflicts
  Run with: npm i -D vitest && npx vitest run
*/
import { describe, it, expect } from 'vitest';
import { isRangeOverlapping, mergeRanges, rangesFromDates, normalizeDate } from '@/utils/dateConflicts';

describe('dateConflicts', () => {
  it('detects overlapping ranges', () => {
    const a = { start: new Date('2025-01-10'), end: new Date('2025-01-15') };
    const b = { start: new Date('2025-01-14'), end: new Date('2025-01-20') };
    expect(isRangeOverlapping(a, b)).toBe(true);
  });

  it('detects non-overlapping ranges', () => {
    const a = { start: new Date('2025-01-10'), end: new Date('2025-01-12') };
    const b = { start: new Date('2025-01-12'), end: new Date('2025-01-20') };
    expect(isRangeOverlapping(a, b)).toBe(false);
  });

  it('merges adjacent and overlapping ranges', () => {
    const merged = mergeRanges([
      { start: new Date('2025-01-10'), end: new Date('2025-01-12') },
      { start: new Date('2025-01-12'), end: new Date('2025-01-15') },
      { start: new Date('2025-01-20'), end: new Date('2025-01-22') },
    ]);
    expect(merged).toHaveLength(2);
    expect(normalizeDate(merged[0].start).toISOString()).toContain('2025-01-10');
    expect(normalizeDate(merged[0].end).toISOString()).toContain('2025-01-15');
  });

  it('creates ranges from discrete dates', () => {
    const dates = [
      new Date('2025-01-01'),
      new Date('2025-01-02'),
      new Date('2025-01-04'),
    ];
    const ranges = rangesFromDates(dates);
    expect(ranges).toHaveLength(2);
  });
});
