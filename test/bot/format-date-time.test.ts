import { describe, expect, it } from 'bun:test';
import { formatDateTime } from '../../src/bot/handlers/router.js';

describe('formatDateTime', () => {
  const now = new Date('2026-12-02T02:00:00.000Z'); // 09:00 WIB, 2 Des 2026

  it('omits the year when the deadline is in the current year', () => {
    const deadline = new Date('2026-12-15T02:00:00.000Z'); // 09:00 WIB, 15 Des 2026
    expect(formatDateTime(deadline, 'Asia/Jakarta', now)).toBe('Selasa, 15 Des, 09.00 WIB');
  });

  it('includes the year when the deadline falls in a later year', () => {
    const deadline = new Date('2027-01-15T02:00:00.000Z'); // 09:00 WIB, 15 Jan 2027
    expect(formatDateTime(deadline, 'Asia/Jakarta', now)).toBe('Jumat, 15 Jan 2027, 09.00 WIB');
  });

  it('includes the year when the deadline is in a previous year', () => {
    const deadline = new Date('2025-01-15T02:00:00.000Z'); // 09:00 WIB, 15 Jan 2025
    expect(formatDateTime(deadline, 'Asia/Jakarta', now)).toBe('Rabu, 15 Jan 2025, 09.00 WIB');
  });

  it('compares calendar years in the user timezone', () => {
    const newYearMorning = new Date('2026-12-31T20:00:00.000Z'); // 03:00 WIB, 1 Jan 2027
    const stillLastYear = new Date('2026-12-31T10:00:00.000Z'); // 17:00 WIB, 31 Des 2026
    expect(formatDateTime(stillLastYear, 'Asia/Jakarta', newYearMorning)).toBe('Kamis, 31 Des 2026, 17.00 WIB');
  });
});
