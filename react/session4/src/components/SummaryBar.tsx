// Testability audit — SummaryBar.tsx
// Q1 Predictable output?   NO — The output changes based on un-injectable context state.
// Q2 No external deps?     NO — Directly calls useInterns context instead of taking props.
// Q3 Dependencies injectable? NO — Data is not passed via props; it reaches out to the context itself.
// Verdict: Low Testability

/*
 * Engineering Principles:
 * useInternForm.ts and SummaryBar.tsx score the worst. 
 * What makes them incredibly hard to test is that their dependencies (the context layer) 
 * are hardcoded directly inside them. To test them, you cannot simply pass in fake data; 
 * you are forced to wrap them in a Provider and mock the entire context state, 
 * which violates the FIRST principle of Isolation/Independence.
 */

// "This file displays the visual summary statistics of the current interns."
// Concerns mixed: UI rendering (JSX) and data derivation (if the math to calculate averages/totals is done directly inside this file instead of a service/container).
//import React from 'react'
import { useInterns } from '../contexts/intern-context'

export function SummaryBar({
  total,
  presentCount,
  averageScore,
}: {
  total: number
  presentCount: number
  averageScore: number
}) {
  return (
    <div data-testid="summary-bar">
      <span>Total: {total}</span>
      <span>Present: {presentCount}</span>
      <span>Average: {averageScore}</span>
    </div>
  )
}

export function SummaryBarContainer() {
  const { interns } = useInterns()
  const total = interns.length
  const presentCount = interns.filter((i) => i.isPresent).length
  const averageScore = interns.length
    ? Math.round(interns.reduce((a, i) => a + i.score, 0) / interns.length)
    : 0
  return <SummaryBar total={total} presentCount={presentCount} averageScore={averageScore} />
}
/*None of these tests use vi.mock() and none require a Provider wrapper.
This proves that Presentational components are immensely easier and faster to test than Container
 components because all dependencies are injected directly via props.
 */