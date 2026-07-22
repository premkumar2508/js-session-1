import { useMemo } from 'react'
import { useInterns } from '../contexts/intern-context'

export default function ScoreStats() {
  const { interns, isLoading } = useInterns()
  const stats = useMemo(() => {
    console.log('Recalculating stats...')
    const scores = interns.map(i => i.score)
    return {
      highest: scores.length > 0 ? Math.max(...scores) : 0,
      lowest:  scores.length > 0 ? Math.min(...scores) : 0,
      average: scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0,
      passing: interns.filter(i => i.score >= 50).length,
    }
  }, [interns])

  if (isLoading) return <p>Loading stats...</p>

  return (
    <div style={{ padding: '12px', background: '#f9f9f9', marginBottom: '12px', border: '1px solid #ddd', color: '#000' }}>
      <p>Highest: {stats.highest} | Lowest: {stats.lowest} | Avg: {stats.average}</p>
      <p>Passing: {stats.passing} of {interns.length}</p>
    </div>
  )
}
 /*EXPENSIVE CALCULATIONS
  Without `useMemo`, sorting arrays and running math functions blocks the main JavaScript thread 
  during every render cycle. By caching it with `useMemo`, React skips the calculation entirely 
  unless the underlying `interns` database has mutated.
  */