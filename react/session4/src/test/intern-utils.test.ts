// src/test/intern-utils.test.ts
import { test, expect } from 'vitest'
import { filterInterns, type Intern } from '../utils/intern-utils'

const mockInterns: Intern[] = [
  { id: 1, name: 'Rahul', role: 'Frontend', score: 90, isPresent: true },
  { id: 2, name: 'Priya', role: 'Backend', score: 85, isPresent: true }
]

test('Returns all interns when searchTerm is empty', () => {
  expect(filterInterns(mockInterns, '')).toEqual(mockInterns)
})

test('Returns only interns whose name matches (case-insensitive)', () => {
  expect(filterInterns(mockInterns, 'rahul')).toHaveLength(1)
})

test('Returns only interns whose role matches (case-insensitive)', () => {
  expect(filterInterns(mockInterns, 'backend')).toHaveLength(1)
})

test('Returns an empty array when no interns match', () => {
  expect(filterInterns(mockInterns, 'DevOps')).toHaveLength(0)
})

test('Returns interns that match on either name OR role', () => {
  expect(filterInterns(mockInterns, 'r')).toHaveLength(2) // 'R' in Rahul, 'r' in Frontend/Priya
})