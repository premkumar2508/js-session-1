// 1. Callers legitimately need to read `interns` (preferably as a read-only list) and `lastFetchedAt`. They should NEVER see `apiUrl` or `_localCache`.
// 2. `_buildUrl` and `_updateCache` are internal helpers and should be strictly private.
// 3. `API_KEY` and `DEFAULT_LIMIT` are internal implementation details and should not be exported.
// 4. If moving to a local JSON file, `apiUrl` and `loadAll` would change. If well-encapsulated, callers using `getAll()` would not break at all.

export type Intern = {
  id: number;
  name: string;
  score: number;
};

export class InternTracker {
  // Refactor to true private fields using '#'
  #interns: Intern[] = [];
  #apiUrl: string = '/api/interns';
  #lastFetchedAt: Date = new Date(0);
  #localCache: Map<number, Intern> = new Map();

 // Public Interface
  async loadAll(): Promise<void> {
    // 1. Call the private method to satisfy TypeScript
    const simulatedEndpoint = this.#buildUrl(1); 

    // For this activity, we simulate a fetch
    this.#interns = [
      { id: 1, name: 'Rahul', score: 92 },
      { id: 2, name: 'Priya', score: 85 }
    ];
    
    this.#lastFetchedAt = new Date();
    
    // Read the private variable to satisfy TypeScript
    console.log(`[Log]: Fetched from ${simulatedEndpoint} at ${this.#lastFetchedAt.toISOString()}`);
    
    this.#interns.forEach(intern => this.#updateCache(intern));
  }

  // Returns a readonly array to prevent external mutation 
  getAll(): readonly Intern[] {
    return this.#interns;
  }

  getById(id: number): Intern | undefined {
    return this.#localCache.get(id);
  }

  // Validated Setter
  updateScore(internId: number, score: number): void {
    if (score < 0 || score > 100) {
      throw new RangeError('Score must be between 0 and 100');
    }
    
    const intern = this.getById(internId);
    if (!intern) {
      throw new Error('Intern not found');
    }

    intern.score = score;
    this.#updateCache(intern);
  }

  // Private helpers (Callers cannot see or execute these)
  #buildUrl(id: number): string {
    return `${this.#apiUrl}/${id}`;
  }

  #updateCache(intern: Intern): void {
    this.#localCache.set(intern.id, intern);
  }
}

//API_KEY and DEFAULT_LIMIT are completely removed/hidden from the export!