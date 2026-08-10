import { render, screen } from '@testing-library/react';
import { test, expect } from 'vitest';
import ScoreBadge, { getScoreLabel } from './ScoreBadge';

// Unit Test
test('getScoreLabel returns Fail for score under 50', () => {
  expect(getScoreLabel(45)).toBe('Fail');
});

// Component Test
test('badge renders Pass when score is 92', () => {
  render(<ScoreBadge score={92} />);
  expect(screen.getByTestId('score-badge')).toHaveTextContent('Pass');
});