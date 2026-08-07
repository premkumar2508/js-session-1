// Testability audit — intern-context.tsx
// Q1 Predictable output?   MOSTLY — State updates are predictable, but ID generation relies on the current time.
// Q2 No external deps?     YES — No network or browser APIs used.
// Q3 Dependencies injectable? NO — The ID generation (Date.now()) is hardcoded inside addIntern.
// Verdict: Medium Testability


/* CONTEXT SEPARATION
Why keep Theme and Interns separate? React Context triggers a re-render for EVERY component 
consuming it when the value changes. If they were combined, toggling Dark Mode would force 
the Intern List to re-render, wasting CPU cycles. Keep contexts isolated by domain.
*/

// Silent failure audit — intern-context.tsx
// Pattern 1: Null operation return. `removeIntern` fails silently (does nothing) if an invalid ID is passed, rather than throwing.
// Pattern 2: Missing guard clauses. `addIntern` does zero type checking or validation and silently accepts corrupted data.

//  "This file manages the global state of interns and provides the functions to add or remove them."
// Concerns mixed (if any): React Context wiring (Provider), state management (useState), and business logic .

import  { createContext, useContext, type ReactNode } from 'react'
import { useInternRepository } from '../repositories/intern-repository'
import { createIntern, calculateAverageScore } from '../services/intern-service'
import type { Intern, InternFormState } from '../types/intern'

interface InternContextValue {
  interns: Intern[];
  isLoading: boolean;
  averageScore: number;
  addIntern: (form: InternFormState) => void;
  removeIntern: (id: number) => void;
}

const InternContext = createContext<InternContextValue | null>(null)

export function InternProvider({ children }: { children: ReactNode }) {
  // 1. Init Repository (State)
  const repo = useInternRepository()

  // 2. Wire Service (Logic) to Repository (State)
  const value: InternContextValue = {
    interns: repo.interns,
    isLoading: repo.isLoading,
    averageScore: calculateAverageScore(repo.interns),
    
    addIntern: (form: InternFormState) => {
      const intern = createIntern(form) // Service layer formatting
      repo.add(intern)                  // Repo layer saving
    },
    removeIntern: (id: number) => repo.remove(id),
  }

  return (
    <InternContext.Provider value={value}>
      {children}
    </InternContext.Provider>
  )
}

export function useInterns() {
  const context = useContext(InternContext)
  if (!context) throw new Error('useInterns must be used inside InternProvider')
  return context
}

// Which silent failure pattern here is most likely to cause a hard-to-diagnose bug?
//`removeIntern` silently ignoring bad IDs. If a UI component accidentally passes a `string` ID instead of a `number` ID, `removeIntern` will silently do nothing. The user clicks "Delete", nothing happens, and no errors appear in the console.