import { test, expect } from 'vitest'

/* VIOLATION: SELF-VALIDATING.
console.log doesn't fail a test. This test will show "PASS" even if the math logic is entirely broken. It creates a false sense of security.
*/

test('calculates average score', () => {
  const scores = [92, 78, 45, 95]
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length
  
  //Actually assert the expected mathematical outcome
  expect(avg).toBe(77.5)
})