import { test, expect, beforeEach } from 'vitest'

/* 
 VIOLATION: INDEPENDENT.
 The `interns` array is shared. If you run test 2 alone, it expects length 2 but only gets 1 because test 1 didn't run to add the first item. Tests must not depend on each other.
*/

let interns: { id: number; name: string }[] = []

// FIX: Reset state before every single test
beforeEach(() => {
  interns = []
})

test('can add first intern', () => {
  interns.push({ id: 1, name: 'Rahul' })
  expect(interns).toHaveLength(1)
})

test('can add second intern', () => {
  interns.push({ id: 2, name: 'Priya' })
  expect(interns).toHaveLength(1) //Now it expects 1 because the array was reset
})