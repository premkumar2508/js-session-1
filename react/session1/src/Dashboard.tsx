function Dashboard() {
  const interns = [
    { id: 1, name: 'Rahul', score: 92, isPresent: true  },
    { id: 2, name: 'Priya', score: 78, isPresent: true  },
    { id: 3, name: 'Amit',  score: 45, isPresent: false },
    { id: 4, name: 'Sneha', score: 95, isPresent: true  },
  ]

  const totalInterns = interns.length
  const totalPresent = interns.filter(i => i.isPresent).length

  return (
    <div className="dashboard" style={{ padding: '2rem' }}>
      <h1>Intern Analytics Dashboard</h1>
     <div className="dashboard-grid" style={{ display: 'grid', gap: '1.5rem', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', marginTop: '2rem' }}>
        {interns.map((intern) => (
          <div 
            key={intern.id} 
            className="intern-card" 
            style={{ 
              background: '#fff', 
              padding: '1.5rem', 
              borderRadius: '8px', 
              border: '1px solid #eee',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
            }}
          >
           <h2 style={{ margin: 0, color: 'blue' }}>{intern.name}</h2>
            <p style={{ color: intern.score >= 50 ? 'green' : 'red', fontWeight: 'bold' }}>
              Score: {intern.score} — {intern.score >= 50 ? 'Pass' : 'Fail'}
            </p>
            
            {intern.score >= 90 && (
              <span style={{ background: '#d1fae5', color: '#065f46', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold', display: 'inline-block', marginBottom: '1rem' }}>
                Top Performer
              </span>
            )}

            <p style={{ margin: '0.5rem 0 0', fontSize: '0.9rem', color: '#666' }}>
              Status: {intern.isPresent ? '🟢 Present today' : '🔴 Absent today'}
            </p>
          </div>
        ))}
      </div>
      
      <hr style={{ border: 'none', borderTop: '1px solid #ddd', margin: '2rem 0' }} />
      
      <footer style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>
        Showing {totalInterns} interns — {totalPresent} present
      </footer>
    </div>
  )
}

export default Dashboard