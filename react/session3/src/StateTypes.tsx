import { useState } from 'react'

interface Intern {
  id:        number
  name:      string
  isPresent: boolean
}

/*TYPESCRIPT INFERENCE
1. Calling `setScore('92')`: TypeScript immediately throws an error: "Argument of type 'string' 
   is not assignable to parameter of type 'number'." It locked the type to number during initialization.
2. Missing field in `setSelected`: If you pass `{ id: 1, name: 'Rahul' }`, TS flags it because 
   `isPresent` is missing from the required `Intern` interface contract.
*/
function StateTypes() {
  const [name,      setName]      = useState('')
  const [score,     setScore]     = useState(0)
  const [isActive,  setIsActive]  = useState(false)

  const [selected,  setSelected]  = useState<Intern | null>(null)
  const [interns,   setInterns]   = useState<Intern[]>([])

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
      <p>Name: {name || '(none)'}</p>
      <p>Score: {score}</p>
      <p>Active: {isActive ? 'Yes' : 'No'}</p>
      <p>Selected: {selected ? selected.name : '(none)'}</p>
      <p>Intern count: {interns.length}</p>
      <button onClick={() => setName('Rahul')}>Set Name</button>
      <button onClick={() => setScore(92)}>Set Score</button>
      <button onClick={() => setIsActive(true)}>Activate</button>
      <button onClick={() => setSelected({ id: 1, name: 'Rahul', isPresent: true })}>Select Intern</button>
      <button onClick={() => setInterns([{ id: 1, name: 'Rahul', isPresent: true }])}>Load Interns</button>
    </div>
  )
}
export default StateTypes