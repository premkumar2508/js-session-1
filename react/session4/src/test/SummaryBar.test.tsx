import { render, screen } from '@testing-library/react'
import { vi, test, expect } from 'vitest'
import SummaryBar from '../components/SummaryBar'
import { useInterns } from '../contexts/intern-context'

// Mock the context wrapper completely
vi.mock('../contexts/intern-context', () => ({
  useInterns: vi.fn()
}))

test('shows correct data when interns exist', () => {
  expect.hasAssertions()
  // Setup mock for the "Happy Path" (3 interns)
  vi.mocked(useInterns).mockReturnValue({
    interns: [
      { id: 1, name: 'Rahul', score: 92, isPresent: true, role: 'Frontend' },
      { id: 2, name: 'Priya', score: 78, isPresent: true, role: 'Backend' },
      { id: 3, name: 'Amit', score: 45, isPresent: false, role: 'Frontend' }
    ],
    isLoading: false,
    addIntern: vi.fn(),
    removeIntern: vi.fn(),
  })

  render(<SummaryBar />)
  expect(screen.getByText(/Total: 3/i)).toBeInTheDocument()
  expect(screen.getByText(/Present: 2/i)).toBeInTheDocument()
})

test('handles zero interns without crashing', () => {
  expect.hasAssertions()
  // Setup mock for the "Empty Path" (0 interns) to fix coverage
  vi.mocked(useInterns).mockReturnValue({
    interns: [],
    isLoading: false,
    addIntern: vi.fn(),
    removeIntern: vi.fn(),
  })

  render(<SummaryBar />)
  expect(screen.getByText(/Total: 0/i)).toBeInTheDocument()
})