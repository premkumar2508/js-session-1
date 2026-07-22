import { useState } from 'react'

interface UseCounterOptions { initial?: number; min?: number; max?: number; step?: number }
interface UseCounterReturn { count: number; increment: () => void; decrement: () => void; reset: () => void }

export default function useCounter({
  initial = 0, min = -Infinity, max = Infinity, step = 1,
}: UseCounterOptions = {}): UseCounterReturn {
  const [count, setCount] = useState<number>(initial)
  
  function increment(): void { setCount(prev => Math.min(prev + step, max)) }
  function decrement(): void { setCount(prev => Math.max(prev - step, min)) }
  function reset(): void { setCount(initial) }

  return { count, increment, decrement, reset }
}

/*CUSTOM HOOK RULES
A regular function returns data. A custom hook is allowed to invoke OTHER React hooks 
(`useState`, `useEffect`) and persist memory across renders. It MUST start with "use" 
so the React Linter can enforce the Rules of Hooks (cannot be called conditionally or in loops).
*/