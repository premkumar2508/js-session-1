import { useState, useEffect } from 'react'

interface Intern { id: number; name: string; score: number; role: string }
const allInterns: Intern[] = [
  { id: 1, name: 'Rahul', score: 92, role: 'Frontend' },
  { id: 2, name: 'Priya', score: 78, role: 'Backend' },
  { id: 3, name: 'Amit', score: 45, role: 'Frontend' },
  { id: 4, name: 'Sneha', score: 95, role: 'Fullstack' },
]

/* THE DEPENDENCY ARRAY
- `[role]`: The effect ONLY runs when the value of `role` changes. Highly optimized.
- `[]`: The effect runs EXACTLY ONCE when the component mounts. If you change the dropdown, nothing happens.
- No Array: The effect runs on EVERY SINGLE RE-RENDER. It destroys performance and invites infinite loops.
*/
function FilteredInterns() {
  const [role, setRole] = useState<string>('all')
  const [filtered, setFiltered] = useState<Intern[]>(allInterns)
  const [isLoading, setIsLoading] = useState<boolean>(false)

  useEffect(() => {
    setIsLoading(true)
    const timeoutId = setTimeout(() => {
      const result = role === 'all' ? allInterns : allInterns.filter(i => i.role === role)
      setFiltered(result)
      setIsLoading(false)
    }, 500)
    
    return () => clearTimeout(timeoutId) // Cleanup prevents memory leaks if component unmounts quickly
  }, [role])

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
      <select value={role} onChange={e => setRole(e.target.value)}>
        <option value="all">All</option>
        <option value="Frontend">Frontend</option>
        <option value="Backend">Backend</option>
        <option value="Fullstack">Fullstack</option>
      </select>
      {isLoading ? <p>Updating...</p> : <ul>{filtered.map(i => <li key={i.id}>{i.name} — {i.role}</li>)}</ul>}
    </div>
  )
}
export default FilteredInterns