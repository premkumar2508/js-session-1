import { useState, useEffect } from 'react'

/* 
1. React.StrictMode
   Observation: Components execute twice in development mode. If you place a `console.log` inside 
   the main body, it fires two times consecutively. It verifies your side effects are clean.
   
2. useLayoutEffect
   `useEffect` runs asynchronously *after* the browser paints the screen. `useLayoutEffect` runs 
   synchronously *before* the browser paints. You use it exclusively to prevent visual flickering 
   when reading DOM layout measurements (like scroll position or div height) before painting.

3. Missing Dependency Arrays
   Without `[]`, `useEffect` runs after every render. If that effect updates a state variable, 
   that state update triggers a re-render... which runs the effect again... updating the state again... 
   causing an infinite loop that crashes the browser tab.

4. useReducer vs useState
   Use `useState` for simple, independent values (strings, booleans). Reach for `useReducer` when 
   you have complex state logic involving multiple sub-values, or when the next state depends 
   heavily on the previous state (like a complex form object). It centralizes update logic outside the component. */

function LiveTimer() {
  const [time, setTime] = useState<number>(0)

  useEffect(() => {
    //  Cleanup Function Demo
    // If you remove the clearInterval return, every time the component re-renders, it spawns a NEW timer.
    // Soon, you will have 50 timers updating the state simultaneously, causing exponential UI glitches.
    const timerId = setInterval(() => setTime(prev => prev + 1), 1000)
    return () => clearInterval(timerId)
  }, [])

  return (
    <div style={{ border: '2px dashed blue', padding: '1rem', margin: '2rem 0' }}>
      <h3>Self-Learning Checkpoint</h3>
      <p>Live Timer (Cleanup test): {time} seconds running.</p>
    </div>
  )
}

export default LiveTimer