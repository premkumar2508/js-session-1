import { renderHook, act } from '@testing-library/react'
import { test, expect } from 'vitest'
import { useInternRepository } from '../repositories/intern-repository'
import type { Intern } from '../types/intern'

const RAHUL: Intern = { id: 1, name: 'Rahul', score: 92, isPresent: true, role: 'Frontend' }

test('repository manages intern state', () => {
  const { result } = renderHook(() => useInternRepository())
  
  // 1. Starts empty
  expect(result.current.interns).toEqual([])

  // 2. add() adds intern
  act(() => result.current.add(RAHUL))
  expect(result.current.interns).toHaveLength(1)

  // 3. update() replaces intern
  act(() => result.current.update({ ...RAHUL, score: 100 }))
  expect(result.current.interns[0].score).toBe(100)

  // 4. remove() deletes intern
  act(() => result.current.remove(1))
  expect(result.current.interns).toEqual([])
})