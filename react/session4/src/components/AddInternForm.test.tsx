import { render, screen, waitFor } from '../test/test-utils'
import userEvent from '@testing-library/user-event'
import AddInternForm from './AddInternForm'
import { describe, test, expect } from 'vitest'

/* DESCRIBE NESTING RULES
Nesting `describe` blocks more than two levels deep turns your test suite into an unreadable 
mess. It forces developers to scroll up 300 lines to figure out what `beforeEach` setup 
context they are currently trapped in. Keep tests flat and explicit.
 */
describe('AddInternForm', () => {

  describe('initial state', () => {
    test('name input is empty', () => {
      render(<AddInternForm />)
      expect(screen.getByPlaceholderText('Intern Name')).toHaveValue('')
    })
    test('score input starts at 0', () => {
      render(<AddInternForm />)
      expect(screen.getByPlaceholderText('Score (0-100)')).toHaveValue(0)
    })
  })

  /* 
   USEREVENT VS FIREEVENT
  `fireEvent.change()` magically mutates the DOM value instantly. Real users don't do that. 
  `userEvent.type()` physically simulates the keydown, keypress, and keyup events in real-time, 
  which properly triggers React's synthetic event system. It prevents tests from passing 
  while the actual browser behavior fails.
   */
  describe('validation', () => {
    test('shows error when name is empty on submit', async () => {
      const user = userEvent.setup()
      render(<AddInternForm />)
      await user.click(screen.getByRole('button', { name: 'Add Intern' }))
      expect(screen.getByText('Name is required')).toBeInTheDocument()
    })

    test('shows error when score is above 100', async () => {
      const user = userEvent.setup()
      render(<AddInternForm />)
      await user.type(screen.getByPlaceholderText('Intern Name'), 'Rahul')
      await user.clear(screen.getByPlaceholderText('Score (0-100)'))
      await user.type(screen.getByPlaceholderText('Score (0-100)'), '150')
      await user.click(screen.getByRole('button', { name: 'Add Intern' }))
      expect(screen.getByText('validateInternForm: score must be 0–100, got: 150')).toBeInTheDocument()
    })

    test('clears error when valid name is entered', async () => {
      const user = userEvent.setup()
      render(<AddInternForm />)
      await user.click(screen.getByRole('button', { name: 'Add Intern' }))
      expect(screen.getByText('Name is required')).toBeInTheDocument()

      await user.type(screen.getByPlaceholderText('Intern Name'), 'Rahul')
      await waitFor(() => {
        expect(screen.queryByText('Name is required')).not.toBeInTheDocument()
      })
    })
  })

  describe('interactions', () => {
    test('Missing Pyramid Layer: Attendance toggle updates state visually', async () => {
      const user = userEvent.setup()
      render(<AddInternForm />)
      
      const checkbox = screen.getByRole('checkbox', { name: /Present/i })
      
      // It should be checked by default
      expect(checkbox).toBeChecked()
      
      // Clicking it should uncheck it
      await user.click(checkbox)
      expect(checkbox).not.toBeChecked()
    })
  })
})