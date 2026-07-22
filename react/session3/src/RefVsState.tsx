import { useState, useRef } from 'react'

/*REF VS STATE
State (`useState`) forces the component to re-render every time the value changes. 
Refs (`useRef`) store data silently across renders WITHOUT triggering a UI update. 
Use State for data the user needs to see. Use Refs for background variables (DOM nodes, timer IDs, previous values).
*/
function RefVsState() {
  const [stateCount, setStateCount] = useState<number>(0)
  const refCount = useRef<number>(0)

  function incrementState(): void { setStateCount(prev => prev + 1) }
  function incrementRef(): void {
    refCount.current += 1
    console.log('Ref value:', refCount.current)
  }

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
      <p>State count (shown in UI): {stateCount}</p>
      <p>Ref count (check console): {refCount.current}</p>
      <button onClick={incrementState}>Increment State</button>
      <button onClick={incrementRef}>Increment Ref</button>
    </div>
  )
}
export default RefVsState