import { useState } from 'react'

/*NUMBER CONVERSION
Even if an input has `type="number"`, the HTML DOM always passes `e.target.value` back to 
JavaScript as a raw string. If you don't wrap it in `Number()`, you will pollute your `number` 
state with a string, crashing calculations later.

 CONTROLLED INPUTS
A controlled input is one where React acts as the "Single Source of Truth." Instead of the DOM 
managing what is typed in the box, the input's `value` is locked to the React state. When the 
user types, it updates the state, and the state updates the UI. This allows instant validation 
and prevents the DOM and memory from desyncing.
*/
function InternForm() {
  const [name,  setName]  = useState<string>('')
  const [score, setScore] = useState<number>(0)

  function handleNameChange(e: React.ChangeEvent<HTMLInputElement>): void {
    setName(e.target.value)
  }
  function handleScoreChange(e: React.ChangeEvent<HTMLInputElement>): void {
    setScore(Number(e.target.value))
  }
  function handleReset(): void {
    setName('')
    setScore(0)
  }

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
      <input type="text" value={name} onChange={handleNameChange} placeholder="Intern name" />
      <input type="number" value={score} onChange={handleScoreChange} placeholder="Score" />
      <p>Name: {name} | Score: {score}</p>
      <button onClick={handleReset}>Reset</button>
    </div>
  )
}
export default InternForm