// src/test/SummaryBar.test.tsx
import { render, screen } from '@testing-library/react'
import { test, expect } from 'vitest'
import { SummaryBar } from '../components/SummaryBar'

test('Shows correct total when passed total=3', () => {
  render(<SummaryBar total={3} presentCount={0} averageScore={0} />)
  expect(screen.getByText('Total: 3')).toBeInTheDocument()
})

test('Shows correct present count when passed presentCount=2', () => {
  render(<SummaryBar total={0} presentCount={2} averageScore={0} />)
  expect(screen.getByText('Present: 2')).toBeInTheDocument()
})

test('Shows averageScore=0 correctly when no interns', () => {
  render(<SummaryBar total={0} presentCount={0} averageScore={0} />)
  expect(screen.getByText('Average: 0')).toBeInTheDocument()
})