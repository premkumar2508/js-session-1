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

import { createContext, useContext, useState, useEffect,type ReactNode } from 'react'

interface Intern { id: number; name: string; score: number; role: string; isPresent: boolean }
interface InternContextType {
  interns: Intern[]
  isLoading: boolean
  addIntern: (intern: Intern) => void
  removeIntern: (id: number) => void
}

const InternContext = createContext<InternContextType | null>(null)

export function InternProvider({ children }: { children: ReactNode }) {
  const [interns, setInterns] = useState<Intern[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)

  useEffect(() => {
    setTimeout(() => {
      setInterns([
        { id: 1, name: 'Rahul', score: 92, role: 'Frontend', isPresent: true },
        { id: 2, name: 'Priya', score: 78, role: 'Backend', isPresent: true },
        { id: 3, name: 'Amit', score: 45, role: 'Frontend', isPresent: false },
        { id: 4, name: 'Sneha', score: 95, role: 'Fullstack', isPresent: true },
      ])
      setIsLoading(false)
    }, 800)
  }, [])

function addIntern(intern: Intern): void { 
    if (!intern) throw new Error(`addIntern: expected intern object, got ${intern}`)
    if (!intern.name || intern.name.trim() === '') throw new Error(`addIntern: name is required, got: ${intern.name}`)
    if (typeof intern.score !== 'number') throw new Error(`addIntern: score must be a number, got: ${typeof intern.score}`)
    
    setInterns(prev => [...prev, intern]) 
  }
 function removeIntern(id: number): void { 
    setInterns(prev => {
      const exists = prev.find(i => i.id === id);
      if (!exists) {
        throw new Error(`removeIntern: no intern found with id=${id}`);
      }
      return prev.filter(i => i.id !== id);
    });
  }
  return (
    <InternContext.Provider value={{ interns, isLoading, addIntern, removeIntern }}>
      {children}
    </InternContext.Provider>
  )
}

export function useInterns(): InternContextType {
  const context = useContext(InternContext)
  if (!context) throw new Error('useInterns must be used inside InternProvider')
  return context
}

// Which silent failure pattern here is most likely to cause a hard-to-diagnose bug?
//`removeIntern` silently ignoring bad IDs. If a UI component accidentally passes a `string` ID instead of a `number` ID, `removeIntern` will silently do nothing. The user clicks "Delete", nothing happens, and no errors appear in the console.