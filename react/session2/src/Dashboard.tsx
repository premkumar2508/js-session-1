import Card from './Card'
import Avatar from './Avatar'
import Badge from './Badge'
import ScoreBar from './ScoreBar'

interface DashboardIntern {
  id:        number
  name:      string
  score:     number
  isPresent: boolean
  role:      string
}

const interns: DashboardIntern[] = [
  { id: 1, name: 'Rahul', score: 92, isPresent: true,  role: 'Frontend' },
  { id: 2, name: 'Priya', score: 78, isPresent: true,  role: 'Backend'  },
  { id: 3, name: 'Amit',  score: 45, isPresent: false, role: 'Frontend' },
  { id: 4, name: 'Sneha', score: 95, isPresent: true,  role: 'Fullstack'},
]

function Dashboard() {
  const totalInterns = interns.length
  const totalPresent = interns.filter(i => i.isPresent).length
  const avgScore = interns.reduce((sum, i) => sum + i.score, 0) / totalInterns

  return (
    <Card title="Intern Performance Dashboard">
      <div style={{ marginBottom: '1rem', fontWeight: 'bold' }}>
        Total: {totalInterns} | Present: {totalPresent} | Avg Score: {avgScore.toFixed(1)}
      </div>

      <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
        {interns.map((intern) => (
          <div key={intern.id} style={{ border: '1px solid #ddd', padding: '1rem', borderRadius: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <Avatar name={intern.name} />
              <h3 style={{ margin: 0 }}>{intern.name}</h3>
            </div>
            
            <ScoreBar score={intern.score} />
            
            {/* 
            By reusing the Badge component, we guarantee visual consistency across the entire app. 
            If the design team decides to round the corners of badges more, we change it in ONE file (Badge.tsx), 
            and it updates instantly across the Role, Status, and Top Performer badges. Hardcoding spans prevents scaling.
            */}
            <div style={{ display: 'flex', gap: '6px', marginTop: '12px' }}>
              <Badge label={intern.role} color="#4f46e5" />
              <Badge label={intern.isPresent ? 'Present' : 'Absent'} color={intern.isPresent ? 'green' : '#e53e3e'} />
              {intern.score >= 90 && <Badge label="Top Performer" color="#d97706" />}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}

export default Dashboard