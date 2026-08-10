// src/test/useInternForm.test.ts
import { renderHook, act } from '@testing-library/react'
import { test, expect, vi } from 'vitest'
import { useInternForm } from '../hooks/useInternForm'

// 1. We mock the entire file here so ANY time generateInternId is called, it returns 999
vi.mock('../utils/generate-id', () => ({
  generateInternId: () => 999
}))

test('submit calls addIntern with right data when valid', () => {
  const addInternMock = vi.fn()
  
  // 2. We only pass addInternMock now, because the ID is handled by the vi.mock above!
  const { result } = renderHook(() => useInternForm(addInternMock))

  act(() => {
    result.current.setName('Rahul')
    result.current.setScore(92)
  })
  
  act(() => {
    result.current.submit()
  })

  expect(addInternMock).toHaveBeenCalledWith({
    id: 999,
    name: 'Rahul',
    role: 'Frontend',
    score: 92,
    isPresent: true
  })
})

test('submit does NOT call addIntern when validation fails', () => {
  const addInternMock = vi.fn()
  const { result } = renderHook(() => useInternForm(addInternMock))

  act(() => {
    result.current.submit() // Empty name triggers validation failure
  })

  expect(addInternMock).not.toHaveBeenCalled()
  expect(result.current.error).toBe('Name is required')
})