import { useState } from 'react'

/*DIRECT MUTATION VS SETTER
You cannot write `count = count + 1` because React is entirely unaware of standard variable 
reassignments. React only repaints the DOM when it is explicitly notified that a state has changed. 
The `setCount` function acts as a trigger: it updates the value in memory AND tells the React 
Reconciliation engine to re-run the component and update the UI.
*/

function Counter() {
  const [count, setCount] = useState<number>(0)

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  )
}
export default Counter