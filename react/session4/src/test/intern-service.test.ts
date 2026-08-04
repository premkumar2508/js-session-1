import { test, expect } from 'vitest'
import { createIntern, validateInternForm, calculateAverageScore, getScoreLabel, filterInterns } from '../services/intern-service'
import type { Intern, InternFormState } from '../types/intern'

const mockForm: InternFormState = { name: ' Rahul ', score: 92.4, role: 'Frontend', isPresent: true }
const mockInterns: Intern[] = [
  { id: 1, name: 'Rahul', score: 90, role: 'Frontend', isPresent: true },
  { id: 2, name: 'Priya', score: 80, role: 'Backend', isPresent: true }
]

test('createIntern formats data and injects ID', () => {
  const result = createIntern(mockForm, () => 999)
  expect(result).toEqual({ id: 999, name: 'Rahul', score: 92, role: 'Frontend', isPresent: true })
})

test('validateInternForm catches errors', () => {
  expect(validateInternForm({ ...mockForm, name: '   ' })).toBe('Name is required')
  expect(validateInternForm({ ...mockForm, score: 150 })).toBe('Score must be 0–100')
  expect(validateInternForm(mockForm)).toBeNull()
})

test('calculateAverageScore averages correctly', () => {
  expect(calculateAverageScore([])).toBe(0)
  expect(calculateAverageScore(mockInterns)).toBe(85)
})

test('getScoreLabel returns Pass or Fail', () => {
  expect(getScoreLabel(50)).toBe('Pass')
  expect(getScoreLabel(49)).toBe('Fail')
})

test('filterInterns filters by query', () => {
  expect(filterInterns(mockInterns, '').length).toBe(2)
  expect(filterInterns(mockInterns, 'priya').length).toBe(1)
})