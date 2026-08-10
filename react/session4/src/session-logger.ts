export interface ISessionLogger {
  recordAttendance(internId: number): void;
  hasAttended(internId: number): boolean;
  getAttendeeCount(): number;
  getAttendeeIds(): readonly number[];
}

export class SessionLogger implements ISessionLogger {
  // Using a Set as our private internal storage. It handles duplicates automatically.
  #attendees: Set<number> = new Set();

  recordAttendance(internId: number): void {
    this.#attendees.add(internId);
  }

  hasAttended(internId: number): boolean {
    return this.#attendees.has(internId);
  }

  getAttendeeCount(): number {
    return this.#attendees.size;
  }

  getAttendeeIds(): readonly number[] {
    // Return a snapshot array, not the live Set itself!
    return Array.from(this.#attendees);
  }
}
