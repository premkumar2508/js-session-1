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

// Code smell audit — useInternForm.ts
// Smell 1: Long function — submit() did validation, state updates, and context calls in one massive block.
// Smell 2: Magic number — score checked against 100 and 0 directly.
// Smell 3: Poor naming — Creating an inline anonymous object instead of naming the payload.


import { useState, type FormEvent } from 'react';
import { generateInternId } from '../utils/generate-id';
import { validateInternForm } from '../utils/intern-validation'; // <-- Added import for extracted pure function

export function useInternForm(addIntern: (intern: any) => void) {
  const [name, setName] = useState('');
  const [score, setScore] = useState(0);
  const [role, setRole] = useState('Frontend');
  const [isPresent, setIsPresent] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
 const submit = (e?: FormEvent) => {
    if (e) e.preventDefault();
    
    // --- Task 6.2: Grouped Logging (Guarded for Dev only) ---
    if (import.meta.env.DEV) {
      console.group('submit() called');
      console.log('Form State:', { name, score, role, isPresent });
      console.log('Validation Error:', validateInternForm(name, score));
      console.groupEnd();
    }
    // --------------------------------------------------------

    const validationError = validateInternForm(name, score);
    if (validationError) {
      setError(validationError);
      return; // Stop execution early
    }
 
    //  Renamed inline anonymous object to `internPayload` for clarity
    const internPayload = { name, score, role, isPresent, id: generateInternId() };
    addIntern(internPayload);

    // Playwright checks that the form clears after submission:
    setName('');
    setScore(0);
    setRole('Frontend');
    setIsPresent(true);
    setError(null);
  };

  return { 
    name, setName, 
    score, setScore, 
    role, setRole, 
    isPresent, setIsPresent, 
    submit, error, setError 
  };
}

/*
RETURN TYPE INTERFACES
Defining `UseInternFormReturn` creates a strict API contract. The component consuming this 
hook gets perfect IntelliSense autocomplete, and the TypeScript compiler prevents the hook 
from accidentally returning undocumented, broken data. 
*/

// Which silent failure pattern here is most likely to cause a hard-to-diagnose bug?
// The `submit` function returning void silently. If another function calls `submit()` and needs to close a modal ONLY if it succeeds, it has no way of knowing if validation failed or passed, leading to the modal closing on invalid data.

// Comment: What was the old name and new name? Why does the new name reveal intent better?
// Answer: Old approach was an anonymous inline object `{ name, score... }`. New name is `internPayload`. It explicitly states that this object is packaged data ready to be sent to the context/API.

// Which smell would you fix first? The long function. Extracting the validation to a pure function makes the rest of the smells obvious.