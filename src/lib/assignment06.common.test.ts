import { describe, expect, it } from 'vitest';
import { checkAvailability } from '@/lib/availability';
import { timeToMinutes } from '@/lib/time';
import { SAMPLE_ROOMS } from '@/data/rooms';

const room101 = SAMPLE_ROOMS[0];
const room103 = SAMPLE_ROOMS[2];

function check(start: string, end: string, room = room101) {
  return checkAvailability(
    room,
    timeToMinutes(start),
    timeToMinutes(end),
    timeToMinutes('08:00')
  );
}

describe('Assignment 06 - Common Test Suite', () => {
  it('T01: Free interval', () => {
    expect(check('12:00', '13:00').available).toBe(true);
  });

  it('T02: Overlapping booking', () => {
    expect(check('10:30', '11:30').reasons)
      .toContain('overlapping-booking');
  });

  it('T03: Blocked room', () => {
    expect(check('12:00', '13:00', room103).reasons)
      .toContain('room-blocked');
  });

  it('T04: Zero duration', () => {
    expect(check('12:00', '12:00').reasons)
      .toContain('invalid-interval');
  });

  it('T05: Duration exceeds 120 minutes', () => {
    expect(check('11:30', '13:31').reasons)
      .toContain('too-long');
  });

  it('T06: Past start time', () => {
    expect(check('07:00', '07:30').reasons)
      .toContain('start-before-now');
  });

  it('T07: Adjacent interval', () => {
    expect(check('11:00', '12:00').available).toBe(true);
  });

  it('T08: Repeated checks preserve bookings', () => {
    const before = JSON.stringify(SAMPLE_ROOMS);
    const first = check('12:00', '13:00');
    expect(first.available).toBe(true);
    expect(check('12:00', '13:00')).toEqual(first);
    expect(check('12:00', '13:00')).toEqual(first);
    expect(JSON.stringify(SAMPLE_ROOMS)).toBe(before);
  });

  it('T09: Exactly 120 minutes', () => {
    expect(check('12:00', '14:00').available).toBe(true);
  });

  it('T10: End before start', () => {
    expect(check('13:00', '12:00').reasons)
      .toContain('invalid-interval');
  });

  it('T11: Malformed time', () => {
    expect(check('10:75', '13:00').reasons)
      .toContain('invalid-interval');
  });

  it('T12: Empty time input', () => {
    expect(check('', '13:00').reasons)
      .toContain('invalid-interval');
  });
});
