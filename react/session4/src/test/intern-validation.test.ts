import { test, expect } from 'vitest';
import { validateInternForm } from '../utils/intern-validation';

// Duplicated test setup factory
// This provides a guaranteed valid "baseline" so tests only have to override what they are actually testing.
const makeInternInput = (overrides = {}) => ({
  name: 'Rahul',
  score: 92,
  ...overrides,
});

// How many tests shared the duplicated setup? 
// All 7 of them. Using `makeInternInput` removes the need to manually type out valid baseline data in every single test block.

test('Returns Name is required when name is empty string', () => {
  const input = makeInternInput({ name: '' });
  expect(validateInternForm(input.name, input.score)).toBe('Name is required');
});

test('Returns Name cannot be only spaces when name is only whitespace', () => {
  const input = makeInternInput({ name: '   ' });
  expect(validateInternForm(input.name, input.score)).toBe('Name cannot be only spaces');
});

test('Returns precise error when score is 101', () => {
  const input = makeInternInput({ score: 101 });
  expect(validateInternForm(input.name, input.score)).toBe('validateInternForm: score must be 0–100, got: 101');
});

test('Returns precise error when score is -1', () => {
  const input = makeInternInput({ score: -1 });
  expect(validateInternForm(input.name, input.score)).toBe('validateInternForm: score must be 0–100, got: -1');
});

test('Returns null when name is Rahul and score is 92', () => {
  const input = makeInternInput(); // Uses default 'Rahul' and 92
  expect(validateInternForm(input.name, input.score)).toBeNull();
});

test('Returns null when score is exactly 0', () => {
  const input = makeInternInput({ score: 0 });
  expect(validateInternForm(input.name, input.score)).toBeNull();
});

test('Returns null when score is exactly 100', () => {
  const input = makeInternInput({ score: 100 });
  expect(validateInternForm(input.name, input.score)).toBeNull();
});

// How many lines of Arrange did each test need? Compare this to testing the same logic through the hook with renderHook. Which is simpler to write and why?
// Just 1 line using the factory! Testing pure functions is vastly simpler than using `renderHook` because there is zero React lifecycle overhead (no Context providers, no act() wrappers) to mock.