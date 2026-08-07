import { describe, it, expect, beforeEach } from 'vitest';
import { SessionLogger } from '../session-logger';

describe('SessionLogger', () => {
  let logger: SessionLogger;

  beforeEach(() => {
    logger = new SessionLogger();
  });

  it('returns false for an intern who has not been recorded', () => {
    expect(logger.hasAttended(1)).toBe(false);
  });

  it('returns true after an intern is recorded', () => {
    logger.recordAttendance(1);
    expect(logger.hasAttended(1)).toBe(true);
  });

  it('counts attendees correctly', () => {
    logger.recordAttendance(1);
    logger.recordAttendance(2);
    expect(logger.getAttendeeCount()).toBe(2);
  });

  it('recording the same intern twice does not change the count', () => {
    logger.recordAttendance(1);
    logger.recordAttendance(1); // Duplicate record
    expect(logger.getAttendeeCount()).toBe(1);
  });

  it('returns all attendee IDs without exposing the internal collection', () => {
    logger.recordAttendance(1);
    logger.recordAttendance(2);
    
    const ids = logger.getAttendeeIds() as number[];
    
    // Attempt to mutate the returned snapshot
    ids.push(999); 
    
    // The internal size should remain unaffected by the caller's mutation
    expect(logger.getAttendeeCount()).toBe(2);
    expect(logger.hasAttended(999)).toBe(false);
  });
});