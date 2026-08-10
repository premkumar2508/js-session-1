import { test, expect, vi, afterEach } from 'vitest'

/* VIOLATION: REPEATABLE.
 It uses new Date(). This test will fail tomorrow because the date changes.
Observe: If we don't call vi.useRealTimers() in afterEach, we permanently freeze the JS clock, which will break any other test in the suite that uses setTimeout.
*/

afterEach(() => {
  vi.useRealTimers()
})

test('score report has todays date', () => {
  // Freeze time so it's always Nov 15, 2024 inside this test
  vi.useFakeTimers()
  vi.setSystemTime(new Date('2024-11-15T12:00:00Z'))
  
  const report = { date: new Date().toISOString().slice(0, 10) }
  expect(report.date).toBe('2024-11-15')
})