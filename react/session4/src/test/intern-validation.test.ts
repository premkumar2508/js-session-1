import { test, expect } from 'vitest'
import { validateInternForm } from '../utils/intern-validation'

test('Returns Name is required when name is empty string', () => {
  expect(validateInternForm('', 90)).toBe('Name is required')
})

test('Returns Name cannot be only spaces when name is only whitespace', () => {
  expect(validateInternForm('   ', 90)).toBe('Name cannot be only spaces')
})

test('Returns precise error when score is 101', () => {
  expect(validateInternForm('Rahul', 101)).toBe('validateInternForm: score must be 0–100, got: 101')
})

test('Returns precise error when score is -1', () => {
  expect(validateInternForm('Rahul', -1)).toBe('validateInternForm: score must be 0–100, got: -1')
})

test('Returns null when name is Rahul and score is 92', () => {
  expect(validateInternForm('Rahul', 92)).toBeNull()
})

test('Returns null when score is exactly 0', () => {
  expect(validateInternForm('Rahul', 0)).toBeNull()
})

test('Returns null when score is exactly 100', () => {
  expect(validateInternForm('Rahul', 100)).toBeNull()
})