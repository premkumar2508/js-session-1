import { useState, useEffect } from 'react'

interface Intern { id: number; name: string; score: number; role: string }

/* SIDE EFFECTS OUTSIDE RENDER
The main body of a React component runs every single time the UI updates. If you put an API 
fetch directly in the body, it fetches data, updates state, triggers a re-render, runs the body again, 
fetches data again... creating a fatal infinite loop. `useEffect` isolates side effects so they 
execute securely outside the render cycle. */

function InternLoader() {
  const [interns, setInterns] = useState<Intern[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)

  useEffect(() => {
    setIsLoading(true)
    setTimeout(() => {
      setInterns([
        { id: 1, name: 'Rahul', score: 92, role: 'Frontend'  },
        { id: 2, name: 'Priya', score: 78, role: 'Backend'   },
        { id: 3, name: 'Amit',  score: 45, role: 'Frontend'  },
        { id: 4, name: 'Sneha', score: 95, role: 'Fullstack' },
      ])
      setIsLoading(false)
    }, 1500)
  }, [])

  if (isLoading) return <p>Loading interns...</p>

  return (
    <ul style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
      {interns.map(i => <li key={i.id}>{i.name} — {i.role} — {i.score}</li>)}
    </ul>
  )
}
export default InternLoader