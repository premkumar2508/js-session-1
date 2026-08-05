import { test, expect, vi } from 'vitest'
import { render, screen, within } from './test-utils'
import userEvent from '@testing-library/user-event'
import Navbar from '../components/Navbar'
import AddInternForm from '../components/AddInternForm'
import InternRow from '../components/InternRow'
import { render as rtlRender } from '@testing-library/react'
import { ThemeProvider } from '../contexts/theme-context'

/* Testing with Providers 
If we imported `render` directly from RTL instead of test-utils, `Navbar` would 
throw a fatal error complaining that `useTheme` must be used within a ThemeProvider. 
The second test below demonstrates that manually wrapping it works exactly the same 
way our `customRender` does automatically.
*/

test('renders the dashboard title', () => {
  render(<Navbar />)
  expect(screen.getByText('Intern Dashboard')).toBeInTheDocument()
})

test('theme toggle button label changes after click', async () => {
  const user = userEvent.setup()
  render(<Navbar />)
  await user.click(screen.getByRole('button', { name: /switch to dark mode/i }))
  expect(screen.getByRole('button', { name: /switch to light mode/i })).toBeInTheDocument()
})

test('renders correctly when wrapped manually in ThemeProvider', () => {
  rtlRender(<ThemeProvider><Navbar /></ThemeProvider>)
  expect(screen.getByText('Intern Dashboard')).toBeInTheDocument()
})

/*  Fake Timers 
`vi.useFakeTimers()` hijacks the global JavaScript clock functions (like setTimeout). 
It allows us to use `vi.runAllTimers()` to instantly skip async delays without actually 
making the test engine wait for real-world seconds to pass.
*/
test('fast forwards timers', () => {
  vi.useFakeTimers()
  const spy = vi.fn()
  setTimeout(spy, 5000)
  vi.runAllTimers()
  expect(spy).toHaveBeenCalled()
  vi.useRealTimers()
})

/*Scoped Queries 
The `within` helper solves collision issues. If we rendered 5 InternRows and used 
`screen.getByRole('button')`, it would find 5 buttons and crash. `within(row)` scopes 
the query strictly to that one HTML node.
 */
test('within helper scopes query to specific node', () => {
  render(<div data-testid="row"><InternRow id={1} name="Rahul" score={92} onRemove={() => {}} /></div>)
  const row = screen.getByTestId('row')
  expect(within(row).getByRole('button', { name: 'Remove' })).toBeInTheDocument()
})

/* Tab Navigation 
  `user.tab()` simulates a user pressing the Tab key on a keyboard. We use `.toHaveFocus()` 
  to assert that the browser successfully moved keyboard focus to the correct input element.
*/
  test('tab navigation moves focus', async () => {
    const user = userEvent.setup()
    
    render(<AddInternForm />)
    
   const nameInput = screen.getByPlaceholderText('Intern Name')
    await user.tab()
    
    expect(nameInput).toHaveFocus()
  })

/*  Coverage Report
Line Coverage measures if the execution engine physically read a line of code. 
Branch Coverage measures if every logical path (like if/else) was executed. 
You can achieve 100% line coverage and still have bugs because you only tested the 
`if` path and entirely missed what happens in the `else` block.
 */