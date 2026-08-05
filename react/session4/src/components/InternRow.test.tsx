import { test, expect, vi } from 'vitest'
import { render, screen } from '../test/test-utils'
import userEvent from '@testing-library/user-event'
import InternRow from './InternRow'

/*Explore screen.debug()
`screen.debug()` prints the raw HTML virtual DOM to your terminal at that exact 
moment in the test. If a query fails to find an element, this shows you exactly 
what React actually rendered, exposing whether your query is wrong or your component logic is broken.
*/

test('finds the Remove button by role', () => {
  render(<InternRow id={1} name="Rahul" score={92} onRemove={() => {}} />)
  // screen.debug() // <-- Try uncommenting this
  const removeButton = screen.getByRole('button', { name: 'Remove' })
  expect(removeButton).toBeInTheDocument()
})

/*`vi.fn()` creates a tracked fake function. Unlike a real JavaScript function, 
you can query a mock function after it runs to assert exactly how many times it was called, 
and inspect the specific arguments it received.
*/

test('calls onRemove with the correct id when Remove is clicked', async () => {
  const user = userEvent.setup()
  const onRemove = vi.fn()
  render(<InternRow id={1} name="Rahul" score={92} onRemove={onRemove} />)
  
  await user.click(screen.getByRole('button', { name: 'Remove' }))
  
  expect(onRemove).toHaveBeenCalledTimes(1)
  expect(onRemove).toHaveBeenCalledWith(1)
})

test('does not call onRemove when row is only rendered', () => {
  const onRemove = vi.fn()
  render(<InternRow id={1} name="Rahul" score={92} onRemove={onRemove} />)
  
  expect(onRemove).not.toHaveBeenCalled()
})