import { describe, expect, it } from 'vitest';
import { computeStats, mergeCalendars, type RawCalendar } from '@/lib/github/fetch';

describe('github calendar merge & stats', () => {
  it('merges multiple accounts day by day and recomputes quartile levels', () => {
    const a: RawCalendar = {
      total: 15,
      levels: new Map([
        ['2026-01-04', 1],
        ['2026-01-05', 2],
        ['2026-01-06', 0],
        ['2026-01-07', 4],
      ]),
      counts: new Map([
        ['2026-01-04', 2],
        ['2026-01-05', 3],
        ['2026-01-06', 0],
        ['2026-01-07', 10],
      ]),
    };
    const b: RawCalendar = {
      total: 8,
      levels: new Map([
        ['2026-01-04', 0],
        ['2026-01-05', 3],
        ['2026-01-06', 1],
        ['2026-01-07', 1],
      ]),
      counts: new Map([
        ['2026-01-04', 0],
        ['2026-01-05', 5],
        ['2026-01-06', 1],
        ['2026-01-07', 2],
      ]),
    };

    const merged = mergeCalendars([a, b]);
    expect(merged.from).toBe('2026-01-04'); // Sunday
    expect(merged.counts).toEqual([2, 8, 1, 12]);
    expect(merged.stats.total).toBe(23);
    expect(merged.stats.activeDays).toBe(4);
    expect(merged.stats.currentStreak).toBe(4);
    expect(merged.stats.longestStreak).toBe(4);
    expect(merged.stats.busiestDay).toEqual({ date: '2026-01-07', count: 12 });
    expect(merged.levels).toHaveLength(4);
    expect([...merged.levels].every((ch) => ch >= '1' && ch <= '4')).toBe(true);
  });

  it('allows an in-progress zero day at the end without breaking current streak', () => {
    const stats = computeStats('2026-02-01', [0, 3, 4, 2, 0], 9);
    expect(stats.activeDays).toBe(3);
    expect(stats.longestStreak).toBe(3);
    expect(stats.currentStreak).toBe(3);
    expect(stats.last30Days).toBe(9);
    expect(stats.busiestDay).toEqual({ date: '2026-02-03', count: 4 });
  });

  it('resets current streak when two consecutive trailing days are zero', () => {
    const stats = computeStats('2026-02-01', [5, 2, 1, 0, 0], 8);
    expect(stats.longestStreak).toBe(3);
    expect(stats.currentStreak).toBe(0);
  });
});
