/*TEST-UTILS OVERRIDE
We import `render` and `screen` from our custom `test-utils` instead of `@testing-library/react` 
because our real components expect to be wrapped inside Context Providers (like ThemeProvider). 
If we used the standard RTL render, any component calling `useTheme()` would immediately crash 
with the "must be used inside ThemeProvider" error we explicitly engineered.
*/
import { render, screen } from '../test/test-utils'
import InternCard from './InternCard'
import { test, expect, vi } from 'vitest'

test('renders the intern name', () => {
  render(<InternCard name="Rahul" score={92} isPresent={true} />)
  expect(screen.getByText('Rahul')).toBeInTheDocument()
})

test('renders the score', () => {
  render(<InternCard name="Rahul" score={92} isPresent={true} />)
  expect(screen.getByText('Score: 92')).toBeInTheDocument()
})

test('shows Present when isPresent is true', () => {
  render(<InternCard name="Rahul" score={92} isPresent={true} />)
  expect(screen.getByText('Present')).toBeInTheDocument()
})

/* GETBY VS QUERYBY
`getBy` immediately throws a fatal error and fails the test if it cannot find the element. 
You cannot use `getBy` to check if something is absent, because the test will crash before 
it reaches the assertion. `queryBy` returns `null` if the element is missing, allowing 
you to logically assert `expect(element).not.toBeInTheDocument()`.
*/
test('does not show Absent when intern is present', () => {
  render(<InternCard name="Rahul" score={92} isPresent={true} />)
  expect(screen.queryByText('Absent')).not.toBeInTheDocument()
})

test('does not show Present when intern is absent', () => {
  render(<InternCard name="Amit" score={45} isPresent={false} />)
  expect(screen.queryByText('Present')).not.toBeInTheDocument()
})

/* EDGE CASE BOUNDARY TESTING
Testing `score={92}` proves the happy path works. Testing `score={0}` and `score={100}` 
proves your boundaries work. If your conditional logic uses `score > 0` instead of `score >= 0`, 
a zero will break the system. Testing absolute limits catches off-by-one errors.
*/
test('renders score of 0 correctly', () => {
  render(<InternCard name="Neha" score={0} isPresent={false} />)
  expect(screen.getByText('Score: 0')).toBeInTheDocument()
  expect(screen.getByText('Absent')).toBeInTheDocument()
})

test('renders score of 100 correctly', () => {
  render(<InternCard name="Neha" score={100} isPresent={true} />)
  expect(screen.getByText('Score: 100')).toBeInTheDocument()
  expect(screen.getByText('Present')).toBeInTheDocument()
})

/* SPYON VS FN VS MOCK
- `vi.fn()`: Creates a dummy function from scratch to track if it gets called (used for props).
- `vi.mock()`: Hijacks an entire external file/module and replaces it with a fake version.
- `vi.spyOn()`: Attaches a tracker to an *existing* real object (like `console`) to monitor it without destroying its original functionality.
*/
test('no console errors during InternCard render', () => {
  const spy = vi.spyOn(console, 'error').mockImplementation(() => {})
  render(<InternCard name="Rahul" score={92} isPresent={true} />)
  expect(spy).not.toHaveBeenCalled()
  spy.mockRestore()
})