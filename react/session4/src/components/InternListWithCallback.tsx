import { useCallback, memo } from 'react'
import { useInterns } from '../contexts/intern-context'
import { useTheme } from '../contexts/theme-context'

interface InternRowProps { id: number; name: string; score: number; onRemove: (id: number) => void }

// Wrapped in React.memo for Self-Learning Task 1
const InternRow = memo(function InternRow({ id, name, score, onRemove }: InternRowProps) {
  const { theme } = useTheme()
  console.log(`InternRow rendered: ${name}`)

  return (
    <div style={{
      background: theme === 'light' ? '#fff' : '#2a2a2a',
      color: theme === 'light' ? '#000' : '#0e0e0e',
      padding: '8px', margin: '4px 0', border: '1px solid #888'
    }}>
      <span>{name} — {score}</span>
      <button onClick={() => onRemove(id)} style={{ marginLeft: '1rem' }}>Remove</button>
    </div>
  )
})

/* USECALLBACK
Every time a component re-renders, it creates brand new function instances in memory. 
If we passed `handleRemove` without `useCallback`, `InternRow` would see a new memory address 
for the `onRemove` prop every render and assume the prop changed, forcing it to re-render 
and destroying the `React.memo` optimization. `useCallback` freezes the memory address.
 */
export default function InternListWithCallback() {
  const { interns, removeIntern, isLoading } = useInterns()

  const handleRemove = useCallback((id: number): void => {
    removeIntern(id)
  }, [removeIntern])

  if (isLoading) return <p>Loading list...</p>

  return (
    <div>
      {interns.map(i => (
        <InternRow key={i.id} id={i.id} name={i.name} score={i.score} onRemove={handleRemove} />
      ))}
    </div>
  )
}