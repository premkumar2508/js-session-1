/*
1. React.memo
   `React.memo` wraps a component and caches its rendered output. It will ONLY re-render if 
   the props change (shallow comparison). It relies heavily on `useCallback` because if a parent 
   passes an un-cached function, `memo` will see a new function reference and re-render anyway.

2. When NOT to use useMemo / useCallback
   Caching is not free. It consumes memory and requires dependency array checks. 
   - DO NOT use `useMemo` for simple arithmetic (e.g., `a + b`). The caching overhead is slower than the math.
   - DO NOT use `useCallback` on standard native HTML elements (e.g., `<button onClick={fn}>`). 
     The DOM doesn't use `React.memo`, so caching the function does absolutely nothing to save renders.

3. useReducer custom hook implementation
   `useReducer` is preferred when the next state depends heavily on the previous state, or when 
   you have many complex sub-actions mutating a single object (like a shopping cart).
  */

import { useReducer } from 'react'

type Action = { type: 'INCREMENT'; step: number } | { type: 'DECREMENT'; step: number } | { type: 'RESET' }
function counterReducer(state: number, action: Action) {
  switch (action.type) {
    case 'INCREMENT': return state + action.step
    case 'DECREMENT': return state - action.step
    case 'RESET': return 0
    default: return state
  }
}
export function useReducerCounter(initial = 0, step = 1) {
  const [count, dispatch] = useReducer(counterReducer, initial)
  return {
    count,
    increment: () => dispatch({ type: 'INCREMENT', step }),
    decrement: () => dispatch({ type: 'DECREMENT', step }),
    reset: () => dispatch({ type: 'RESET' })
  }
}

export default function SelfLearning() { return null }

/* 
4. Context vs Redux/Zustand
   `useContext` is NOT a state management tool; it is a dependency injection tool. If your data 
   updates frequently (like a live trading graph), Context will brutally force every consumer to 
   re-render. Zustand and Redux allow components to subscribe to specific slivers of state, preventing 
   unnecessary re-renders at scale.
*/