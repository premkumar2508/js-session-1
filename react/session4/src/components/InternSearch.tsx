import useInternSearch from '../hooks/useInternSearch'
import { useInterns } from '../contexts/intern-context'

export default function InternSearch() {
  const { interns } = useInterns()
  const { search, setSearch, stats } = useInternSearch(interns)

  return (
    <div style={{ marginBottom: '16px' }}>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search interns by name..."
        style={{ width: '100%', padding: '10px', boxSizing: 'border-box', marginBottom: '8px', border: '1px solid #ccc' }}
      />
      <p style={{ fontSize: '0.9rem', color: '#555', margin: 0 }}>
        Found {stats.total} total ({stats.present} present)
      </p>
    </div>
  )
}