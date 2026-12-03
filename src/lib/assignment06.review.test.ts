import { describe, expect, it } from 'vitest';
import { checkAvailability } from '@/lib/availability';
import {
  timeToMinutes,
  minutesToLabel,
  quickSetTimes,
} from '@/lib/time';
import { SAMPLE_ROOMS } from '@/data/rooms';

const room = SAMPLE_ROOMS[0];

describe('Assignment 06 - Agentic Review Verification', () => {
  it('F01: rejects invalid minute values', () => {
    expect(timeToMinutes('10:75')).toBeNaN();
  });

  it('F02: rejects malformed time strings', () => {
    expect(timeToMinutes('10:30:99')).toBeNaN();
  });

  it('F03: rejects fractional minutes', () => {
    const result = checkAvailability(room, 720.5, 780, 480);
    expect(result.available).toBe(false);
  });

  it('F04: rejects negative current time', () => {
    const result = checkAvailability(room, 720, 780, -1);
    expect(result.available).toBe(false);
  });

  it('F05: rejects invalid quick-set current time', () => {
    expect(quickSetTimes(NaN, 0)).toBeNull();
  });

  it('F06: displays midnight correctly', () => {
    expect(minutesToLabel(1440)).toBe('12:00 AM');
  });
});
