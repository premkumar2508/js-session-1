// src/test/generate-id.test.ts
import { test, expect } from 'vitest'
import { generateInternId } from '../utils/generate-id'

test('Generates ID with expected format using injected values', () => {
  const fixedNow = () => 1600000000000
  const fixedRandom = () => 0.5
  expect(generateInternId(fixedNow, fixedRandom)).toBe('intern-1600000000000-0.5')
})

test('Returns identical IDs when called twice with same injected values (Repeatable)', () => {
  const fixedNow = () => 12345
  const fixedRandom = () => 0.99
  const id1 = generateInternId(fixedNow, fixedRandom)
  const id2 = generateInternId(fixedNow, fixedRandom)
  expect(id1).toBe(id2)
})