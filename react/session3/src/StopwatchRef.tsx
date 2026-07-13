import { useState, useRef } from 'react'

/* STORING TIMER IDS
`setInterval` returns an ID used to kill the timer later. If we store that ID in state, updating 
the state forces an unnecessary UI re-render just to save a backend number. The timer ID doesn't 
affect the view, so it belongs in a Ref. */

function StopwatchRef() {
  const [seconds, setSeconds] = useState<number>(0)
  const [isRunning, setIsRunning] = useState<boolean>(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  function handleStart(): void {
    if (isRunning) return
    setIsRunning(true)
    intervalRef.current = setInterval(() => setSeconds(prev => prev + 1), 1000)
  }
  function handleStop(): void {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setIsRunning(false)
  }
  function handleReset(): void {
    if (intervalRef.current) clearInterval(intervalRef.current)
    setIsRunning(false)
    setSeconds(0)
  }

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
      <p>Time: {seconds}s</p>
      <button onClick={handleStart} disabled={isRunning}>Start</button>
      <button onClick={handleStop} disabled={!isRunning}>Stop</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  )
}
export default StopwatchRef