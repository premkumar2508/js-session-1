// Testability
// Q1 Predictable output?   YES — Given the same interns array and searchTerm, it always returns the same filtered list.
// Q2 No external deps?     YES — It relies purely on the React useMemo hook; no network or browser APIs.
// Q3 Dependencies injectable? YES — Data (interns) and searchTerm are passed as arguments.
// Verdict: Higly Testable

/* USEMEMO IMPACT
If you remove `useMemo`, the `.filter()` and `.reduce()` operations run on EVERY re-render of 
the consuming component. If the component re-renders because a different state (like a modal opening) 
changes, the expensive loop processes 10,000 array items for no reason. `useMemo` caches the 
result and only recalculates if `interns` or `search` explicitly change.
 */

// Silent failure audit — useInternSearch.ts
// Pattern 1: Silent defaults masking missing values. `interns.length > 0 ? ... : 0` masks `NaN` (dividing by zero) by defaulting to `0`.

// Job: "This file manages the search input string and computes the filtered list and average statistics."
// Concerns mixed : UI state (holding the search string) and business logic (filtering arrays and calculating mathematical averages).


// Smell 1: Long function — The useMemo hook was calculating total, present, and average all in one massive inline object.
// Smell 2: Anonymous function — The reduce callback was doing complex math anonymously.
// Smell 3: Mixed concerns — Searching and stat calculating combined.
// Which smell to fix first? The long inline object. Extracting the stats logic makes the component highly readable.

import { useState, useMemo } from 'react'
import { assert } from '../utils/assert'

interface Intern { id: number; name: string; score: number; role: string; isPresent: boolean }
interface UseInternSearchReturn {
  search: string
  setSearch: (value: string) => void
  filtered: Intern[]
  stats: { total: number; present: number; avg: number }
}

// REFACTORING: (Extract a second function with a long body) 
export function calculateStats(interns: Intern[]) {
  const total = interns.length;
  const present = interns.filter(i => i.isPresent).length;
  const avg = total > 0 ? Math.round(interns.reduce((s, i) => s + i.score, 0) / total) : 0;
  
  return { total, present, avg };
}

export default function useInternSearch(interns: Intern[]): UseInternSearchReturn {
  const [search, setSearch] = useState<string>('')

  const filtered = useMemo<Intern[]>(() =>
    interns.filter(i => i.name.toLowerCase().includes(search.toLowerCase())),
  [interns, search])

  // Refactored to use the clean extracted pure function!
  const stats = useMemo(() => calculateStats(interns), [interns])

  assert(Array.isArray(filtered), 'useInternSearch: filter must always return an array')
  
  return { search, setSearch, filtered, stats }
}

/*Before the refactor, the Arrange step for testing useInternForm required wrapping the hook in a mock context provider.
 After refactoring, the Arrange step is simply creating a vi.fn() and passing it in. 
 The test is completely isolated from the Context API.
 */
//Which silent failure pattern here is most likely to cause a hard-to-diagnose bug?
//The silent default to 0 for the average score. If a bug deletes the intern array, the dashboard shows an average score of "0". The developer might think all interns scored a zero, rather than realizing the data is completely missing.