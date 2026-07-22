import { test, expect, vi } from 'vitest'
import { render, screen } from '../test/test-utils'
import InternList from './InternList'

/*  "Mock as little as possible" Rule 
You should only mock hard architectural boundaries (like network requests, external APIs, 
or global Contexts that are hard to inject).
*/
vi.mock('../contexts/intern-context', () => ({
  useInterns: () => ({
    interns: [
      { id: 1, name: 'Rahul', score: 92, role: 'Frontend', isPresent: true },
      { id: 2, name: 'Priya', score: 78, role: 'Backend', isPresent: true },
      { id: 3, name: 'Amit', score: 45, role: 'Fullstack', isPresent: false },
    ],
    isLoading: false,
    addIntern: vi.fn(),
    removeIntern: vi.fn(),
  }),
  InternProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}))

test('renders all interns from context', () => {
  render(<InternList />)
 expect(screen.getByText(/Rahul/i)).toBeInTheDocument()
  expect(screen.getByText(/Priya/i)).toBeInTheDocument()
  expect(screen.getByText(/Amit/i)).toBeInTheDocument()
})

test('renders correct number of intern cards', () => {
  render(<InternList />)
  const removeButtons = screen.getAllByRole('button', { name: 'Remove' })
  expect(removeButtons).toHaveLength(3)
})