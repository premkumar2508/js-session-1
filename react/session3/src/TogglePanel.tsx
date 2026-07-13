import { useState } from 'react'

/*FUNCTIONAL UPDATES (prev => !prev)
`setIsOpen(!isOpen)` uses the value of state at the exact moment the component was rendered (closure).
If multiple updates happen rapidly, this causes stale state bugs. `setIsOpen(prev => !prev)` passes 
a function. React guarantees that `prev` is the absolute most recent state in memory, making it 
ironclad for toggles and asynchronous intervals. */

function TogglePanel() {
  const [isOpen, setIsOpen] = useState<boolean>(false)

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
      <button onClick={() => setIsOpen(prev => !prev)}>
        {isOpen ? 'Hide Details' : 'Show Details'}
      </button>

      {isOpen && (
        <div style={{ marginTop: '1rem', background: '#f0f0f0', padding: '1rem' }}>
          <p>Name: Rahul</p>
          <p>Score: 92</p>
          <p>Role: Frontend</p>
        </div>
      )}
    </div>
  )
}
export default TogglePanel