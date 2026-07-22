import { useState, useEffect } from 'react'

/*EVENT LISTENER CLEANUP
If you omit the cleanup `return () => window.removeEventListener(...)` and open/close the panel 
5 times, you attach 5 duplicate event listeners to the global window object. Hitting escape will 
fire `handleKeyDown` 5 times simultaneously. Over time, this memory leak will suffocate the browser.
*/

function EscapeHandler() {
  const [isOpen, setIsOpen] = useState<boolean>(false)

  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(e: KeyboardEvent): void {
      if (e.key === 'Escape') setIsOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
      <button onClick={() => setIsOpen(true)}>Open Panel</button>
      {isOpen && (
        <div style={{ border: '1px solid #f00', padding: '16px', marginTop: '8px' }}>
          <p>Panel is open. Press Escape to close.</p>
          <button onClick={() => setIsOpen(false)}>Close</button>
        </div>
      )}
    </div>
  )
}
export default EscapeHandler