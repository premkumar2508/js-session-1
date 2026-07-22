import { useState } from 'react'

interface Intern { id: number; name: string }

/* IMMUTABILITY IN ARRAYS
React determines if a re-render is necessary by comparing the memory address of the state object .
If you use `prev.push(newIntern)`, you mutated the array, but it's the SAME array in memory. 
React sees no change and refuses to re-render the UI. Creating a brand new array via `[...prev, new]` 
or `.filter()` generates a new memory address, forcing the engine to update the screen.
*/

function InternList() {
  const [interns, setInterns] = useState<Intern[]>([])
  const [inputName, setInputName] = useState<string>('')
  const [nextId, setNextId] = useState<number>(1)

  function handleAdd(): void {
    if (!inputName.trim()) return
    setInterns(prev => [...prev, { id: nextId, name: inputName.trim() }])
    setNextId(prev => prev + 1)
    setInputName('')
  }
  function handleRemove(id: number): void {
    setInterns(prev => prev.filter(i => i.id !== id))
  }

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
      <input type="text" value={inputName} onChange={e => setInputName(e.target.value)} placeholder="Intern name" />
      <button onClick={handleAdd}>Add</button>
      <p>Total: {interns.length}</p>
      <ul>
        {interns.map(i => (
          <li key={i.id}>{i.name} <button onClick={() => handleRemove(i.id)}>Remove</button></li>
        ))}
      </ul>
    </div>
  )
}
export default InternList