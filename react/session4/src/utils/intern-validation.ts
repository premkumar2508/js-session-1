// Silent failure audit — intern-validation.ts
// Pattern: returning null instead of throwing on critical failure.

// Code smell audit — intern-validation.ts
// Smell 1: Duplication — Validation logic was repeated in both form submission and API endpoints.
// Smell 2: Magic numbers — 0 and 100 were hardcoded instead of imported constants.
// Smell 3: Deep nesting — Nested if/else statements instead of guard clauses.
// Which smell to fix first? Deep nesting, because flattening the logic makes it instantly readable.

import { assert } from './assert';
import { MIN_SCORE, MAX_SCORE } from './constants'; 

export function validateInternForm(name: string, score: number): string | null {
  // Precondition assertions
  assert(typeof name === 'string', `validateInternForm: name must be a string, got: ${typeof name}`);
  assert(typeof score === 'number', `validateInternForm: score must be a number, got: ${typeof score}`);

  // Refactored using Guard Clauses (Task 5.1)
  if (!name) return 'Name is required';
  if (!name.trim()) return 'Name cannot be only spaces';
  
  // Task 2.2: Replaced magic numbers with MIN_SCORE and MAX_SCORE
  if (score < MIN_SCORE || score > MAX_SCORE) {
    return `validateInternForm: score must be 0–100, got: ${score}`; 
  }

  return null;
}

// What is the difference between the assert check and the validation logic? 
// The assert checks for programmer errors (wrong types), while the validation logic checks for user errors (bad input). Asserts throw unconditionally and crash the app, while validation returns a graceful message.

//  How many levels of nesting did the before have? How many does the after have?
// The old version had 3 levels of nested if/else blocks. The refactored version has 0 levels of nesting. It reads exactly like a sentence: if name is empty, stop. If score is bad, stop. Otherwise, succeed.