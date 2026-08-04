// Testability 
// Q1 Predictable output?   NO — Relies on internal state and side effects (calling context directly).
// Q2 No external deps?     NO — Directly imports and uses the useInterns context.
// Q3 Dependencies injectable? NO — The context and ID generation are hardcoded inside the hook.
// Verdict: Low Testability

// Silent failure audit — useInternForm.ts
// Pattern 1: Functions that return without indicating success or failure. The `submit` function returns `void` whether it succeeds or fails.
// Pattern 2: Silent early returns. `if (!name.trim()) return` halts execution without throwing.

//  "This file manages the local input state of the form and handles the submission process."
// Concerns mixed: Form state management (useState), business logic (validating name/score), and coordination (calling the context to save data).

import { useState, type FormEvent } from 'react'
import { generateInternId } from '../utils/generate-id'
export function useInternForm(addIntern: (intern: any) => void) {
  const [name, setName] = useState('')
  const [score, setScore] = useState(0)
  const [role, setRole] = useState('Frontend')
  const [isPresent, setIsPresent] = useState(true)
  const [error, setError] = useState<string | null>(null)
  
  const submit = (e?: FormEvent) => {
    if (e) e.preventDefault()
    
    if (!name.trim()) {
      setError('Name is required')
      return
    }
    if (score < 0 || score > 100) {
      setError('Score must be 0–100')
      return
    }

    // Pass all 4 fields to your context
     addIntern({ name, score, role, isPresent, id: generateInternId() })
    // Playwright checks that the form clears after submission:
    setName('')
    setScore(0)
    setRole('Frontend')
    setIsPresent(true)
    setError(null)
  }

  return { 
    name, setName, 
    score, setScore, 
    role, setRole, 
    isPresent, setIsPresent, 
    submit, error, setError 
  }
}
/*
RETURN TYPE INTERFACES
Defining `UseInternFormReturn` creates a strict API contract. The component consuming this 
hook gets perfect IntelliSense autocomplete, and the TypeScript compiler prevents the hook 
from accidentally returning undocumented, broken data. 
*/

//  Which silent failure pattern here is most likely to cause a hard-to-diagnose bug?
//  The `submit` function returning void silently. If another function calls `submit()` and needs to close a modal ONLY if it succeeds, it has no way of knowing if validation failed or passed, leading to the modal closing on invalid data.