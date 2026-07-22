import { useState, useEffect, useRef } from 'react'

interface Intern { id: number; name: string; score: number; role: string; isPresent: boolean }

const mockDatabase: Intern[] = [
  { id: 1, name: 'Rahul', score: 92, role: 'Frontend', isPresent: true },
  { id: 2, name: 'Priya', score: 78, role: 'Backend', isPresent: true },
  { id: 3, name: 'Amit', score: 45, role: 'Frontend', isPresent: false },
  { id: 4, name: 'Sneha', score: 95, role: 'Fullstack', isPresent: true },
]

function Dashboard() {
  
  const [interns, setInterns] = useState<Intern[]>([])
  const [search, setSearch] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [isPanelOpen, setIsPanelOpen] = useState<boolean>(false)


  const searchInputRef = useRef<HTMLInputElement>(null)


  useEffect(() => {
    const timer = setTimeout(() => {
      setInterns(mockDatabase)
      setIsLoading(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

 
  useEffect(() => {
    if (isPanelOpen) searchInputRef.current?.focus()
  }, [isPanelOpen])

  
  const filteredInterns = interns.filter(intern => 
    intern.name.toLowerCase().includes(search.toLowerCase())
  )

  if (isLoading) return <div style={{ padding: '2rem' }}>Loading Dashboard Infrastructure...</div>

  return (
    <div style={{ border: '2px solid #333', padding: '2rem', borderRadius: '8px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Intern Operations Control</h1>
      
      <button onClick={() => setIsPanelOpen(prev => !prev)} style={{ marginBottom: '1rem' }}>
        {isPanelOpen ? 'Close Search Panel' : 'Open Search Panel'}
      </button>

      {isPanelOpen && (
        <div style={{ background: '#f9f9f9', padding: '1rem', marginBottom: '1rem', border: '1px solid #ddd' }}>
          <input 
            ref={searchInputRef}
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name..."
            style={{ padding: '0.5rem', width: '100%', boxSizing: 'border-box' }}
          />
        </div>
      )}

      <p style={{ fontWeight: 'bold' }}>Showing {filteredInterns.length} of {interns.length} interns</p>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {filteredInterns.map(intern => (
          <div key={intern.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', border: '1px solid #ccc', borderRadius: '4px' }}>
            <div>
              <h3 style={{ margin: 0 }}>{intern.name}</h3>
              <p style={{ margin: '4px 0 0', color: '#666' }}>Role: {intern.role}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ margin: 0, fontWeight: 'bold' }}>Score: {intern.score}</p>
              <span style={{ 
                background: intern.score >= 50 ? 'green' : 'red', 
                color: 'white', 
                padding: '2px 8px', 
                borderRadius: '4px',
                fontSize: '0.8rem'
              }}>
                {intern.score >= 50 ? 'PASS' : 'FAIL'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
export default Dashboard