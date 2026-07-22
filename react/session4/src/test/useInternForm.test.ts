import { test, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import type { ChangeEvent } from 'react'
import useInternForm from '../hooks/useInternForm'

test('isValid returns false and sets error when name is empty', () => {
  // Arrange
  const { result } = renderHook(() => useInternForm())
  let valid: boolean
  // Act
  act(() => { valid = result.current.isValid() })
  // Assert
  expect(valid!).toBe(false)
  expect(result.current.error).toBe('Name is required')
})

test('isValid returns true when name and score are valid', () => {
  // Arrange
  const { result } = renderHook(() => useInternForm())
  act(() => { 
    result.current.handleChange({ target: { name: 'name', value: 'Sneha' } } as ChangeEvent<HTMLInputElement>) 
    result.current.handleChange({ target: { name: 'score', value: '88' } } as ChangeEvent<HTMLInputElement>) 
  })
  let valid: boolean
  
  // Act
  act(() => { valid = result.current.isValid() })
  
  // Assert
  expect(valid!).toBe(true)
  expect(result.current.error).toBe('')
})

test('isValid blocks scores over 100 to fix branch coverage', () => {
  // Arrange
  const { result } = renderHook(() => useInternForm())
  act(() => { 
    result.current.handleChange({ target: { name: 'name', value: 'Rahul' } } as ChangeEvent<HTMLInputElement>) 
    result.current.handleChange({ target: { name: 'score', value: '150' } } as ChangeEvent<HTMLInputElement>) 
  })
  
  // Act
  let valid: boolean
  act(() => { valid = result.current.isValid() })
  
  // Assert
  expect(valid!).toBe(false)
  expect(result.current.error).toMatch(/score/i) // Asserts the error mentions the score
})