import { test, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import useCounter from './useCounter'

/* 
result.current 
`result.current` holds the live memory reference to the hook's return values. 
React state changes asynchronously. If you read it before the `act()` call, you 
are looking at stale data from the initial render, and the test will fail.
 */

test('initialises with the default value of 0', () => {
  const { result } = renderHook(() => useCounter())
  expect(result.current.count).toBe(0)
})

test('initialises with a custom initial value', () => {
  // FIX: Passed as an options object instead of a raw number
  const { result } = renderHook(() => useCounter({ initial: 10 }))
  expect(result.current.count).toBe(10)
})

test('increment increases count by 1', () => {
  const { result } = renderHook(() => useCounter())
  act(() => result.current.increment())
  expect(result.current.count).toBe(1)
})

test('decrement decreases count by 1', () => {
  const { result } = renderHook(() => useCounter({ initial: 5 }))
  act(() => result.current.decrement())
  expect(result.current.count).toBe(4)
})

test('reset returns count to the initial value', () => {
 
  const { result } = renderHook(() => useCounter({ initial: 10 }))
  act(() => result.current.increment())
  act(() => result.current.increment())
  act(() => result.current.reset())
  expect(result.current.count).toBe(10)
})