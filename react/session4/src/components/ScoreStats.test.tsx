import { test, expect } from 'vitest'
import { render, screen, waitFor } from '../test/test-utils'
import ScoreStats from './ScoreStats'

test('shows loading state initially', () => {
  render(<ScoreStats />)
  
  expect(screen.getByText(/Loading stats/i)).toBeInTheDocument()
})

test('shows intern data after loading completes', async () => {
  render(<ScoreStats />)
  const highest = await screen.findByText(/Highest:/i)
  expect(highest).toBeInTheDocument()
  expect(screen.queryByText(/Loading stats/i)).not.toBeInTheDocument()
})

test('multiple elements appear after data loads', async () => {
  render(<ScoreStats />)
  await waitFor(() => {
    expect(screen.getByText(/Highest:/i)).toBeInTheDocument()
    expect(screen.getByText(/Passing:/i)).toBeInTheDocument()
  })
})