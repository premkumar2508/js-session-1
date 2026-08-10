import { describe, it, expect, beforeEach } from 'vitest';
import { InternTracker } from '../services/intern-tracker';

describe('InternTracker.updateScore', () => {
  let tracker: InternTracker;

  beforeEach(async () => {
    tracker = new InternTracker();
    await tracker.loadAll(); // Loads mock data: Rahul (1) and Priya (2)
  });

  it('throws RangeError if score is out of 0–100 range', () => {
    expect(() => tracker.updateScore(1, 150)).toThrowError(RangeError);
    expect(() => tracker.updateScore(1, -10)).toThrowError(RangeError);
  });

  it('throws if the intern does not exist', () => {
    expect(() => tracker.updateScore(999, 80)).toThrowError('Intern not found');
  });

  it('updates the score without exposing internal state', () => {
    tracker.updateScore(1, 95);
    const updatedIntern = tracker.getById(1);
    
    expect(updatedIntern?.score).toBe(95);
    
    // We didn't have to use .#interns to verify this
    // The public interface gave us exactly what we needed.
  });
});