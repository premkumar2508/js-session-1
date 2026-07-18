import { render, screen } from '../test/test-utils'
import InternCard from './InternCard'
import { test, expect} from 'vitest'
/* GETBYROLE VS GETALLBYROLE
`getByRole` strictly expects exactly ONE matching element in the DOM. If it finds zero, or if 
it finds two or more, it throws an error. `getAllByRole` expects one or more elements and 
returns them as an Array. Use `getBy` for unique targets (a submit button). Use `getAllBy` 
for lists (finding all <li> tags in a dropdown).

screen.debug()
`screen.debug()` prints the current virtual DOM HTML directly to your terminal. When a test 
fails because it can't find an element, this shows you exactly what React actually rendered, 
exposing if your query is wrong or if your component logic is broken.
*/
test('getByText throws when element is missing', () => {
  render(<InternCard name="Rahul" score={92} isPresent={true} />)
  expect(screen.getByText('Rahul')).toBeInTheDocument()
})

test('queryBy returns null when element is missing', () => {
  render(<InternCard name="Rahul" score={92} isPresent={true} />)
  expect(screen.queryByText('Absent')).not.toBeInTheDocument()
})

test('getAllBy finds multiple elements', () => {
  render(
    <div>
      <InternCard name="Rahul" score={92} isPresent={true} />
      <InternCard name="Priya" score={78} isPresent={true} />
    </div>
  )
  const presentBadges = screen.getAllByText('Present')
  expect(presentBadges).toHaveLength(2)
})