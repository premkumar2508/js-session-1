// Silent failure audit — intern-validation.ts
// Pattern: returning null instead of throwing on critical failure.

import { assert } from './assert'

export function validateInternForm(name: string, score: number): string | null {
  // Precondition assertions (Task 5.2)
  assert(typeof name === 'string', `validateInternForm: name must be a string, got: ${typeof name}`);
  assert(typeof score === 'number', `validateInternForm: score must be a number, got: ${typeof score}`);

  // Guard clauses ordered cheapest first (Task 3.2)
  if (!name) return 'Name is required';
  if (!name.trim()) return 'Name cannot be only spaces';
  if (score < 0 || score > 100) return `validateInternForm: score must be 0–100, got: ${score}`; // Improved Error (Task 4.2)

  return null;
}
//  What is the difference between the assert check and the validation logic? 
//  The assert checks for programmer errors (wrong types), while the validation logic checks for user errors (bad input). Asserts throw unconditionally and crash the app, while validation returns a graceful message.