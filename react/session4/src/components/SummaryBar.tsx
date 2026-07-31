import { useInterns } from '../contexts/intern-context'

export default function SummaryBar() {
  // Dependency: This component relies on the external Context API
  const { interns } = useInterns()

  // Business Logic Math
  const total = interns.length
  const presentCount = interns.filter(intern => intern.isPresent).length
  
  const averageScore = total === 0 
    ? 0 
    : interns.reduce((sum, intern) => sum + intern.score, 0) / total

  return (
    <div style={{ 
      padding: '16px', 
      background: '#f8f9fa', 
      border: '1px solid #dee2e6',
      display: 'flex', 
      gap: '24px',
      marginTop: '20px' 
    }}>
      <p style={{ margin: 0, fontWeight: 'bold' }}>
        Total: {total}
      </p>
      <p style={{ margin: 0, fontWeight: 'bold' }}>
        Present: {presentCount}
      </p>
      <p style={{ margin: 0, fontWeight: 'bold' }}>
        Average: {averageScore.toFixed(1)}
      </p>
    </div>
  )
}