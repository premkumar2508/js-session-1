import { test, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import type { ChangeEvent } from 'react'
import useInternForm from './useInternForm'

/*
Testing the hook directly strips the DOM out entirely. It isolates your core business 
logic (validation, state math). It proves the brain works flawlessly without being 
brittle or dependent on what the UI happens to look like structurally.
 */

test('initialises with empty form state', () => {
  const { result } = renderHook(() => useInternForm())
  expect(result.current.form.name).toBe('')
  expect(result.current.form.score).toBe(0)
  expect(result.current.form.role).toBe('Frontend')
  expect(result.current.error).toBe('')
})

test('isValid returns false and sets error when name is empty', () => {
  const { result } = renderHook(() => useInternForm())
  let valid: boolean
  act(() => { valid = result.current.isValid() })
  expect(valid!).toBe(false)
  expect(result.current.error).toBe('Name is required')
})

test('isValid returns true when name and score are valid', () => {
  const { result } = renderHook(() => useInternForm())
  act(() => { result.current.handleChange({ target: { name: 'name', value: 'Rahul' } } as ChangeEvent<HTMLInputElement>) })
  act(() => { result.current.handleChange({ target: { name: 'score', value: '92' } } as ChangeEvent<HTMLInputElement>) })
  let valid: boolean
  act(() => { valid = result.current.isValid() })
  expect(valid!).toBe(true)
  expect(result.current.error).toBe('')
})

test('handleReset clears form values and error', () => {
  const { result } = renderHook(() => useInternForm())
  act(() => { result.current.handleChange({ target: { name: 'name', value: 'Rahul' } } as ChangeEvent<HTMLInputElement>) })
  act(() => { result.current.isValid() })
  act(() => { result.current.handleReset() })
  expect(result.current.form.name).toBe('')
  expect(result.current.error).toBe('')
})