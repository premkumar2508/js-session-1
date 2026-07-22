import { useTheme } from '../contexts/theme-context'

export default function Navbar() {
  const { theme, toggleTheme } = useTheme()

  return (
    <nav style={{
      background: theme === 'light' ? '#f5f5f5' : '#1a1a1a',
      color:      theme === 'light' ? '#000'    : '#fff',
      padding:    '12px 24px',
      display:    'flex',
      justifyContent: 'space-between',
      borderBottom: '1px solid #ccc'
    }}>
      <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>Intern Dashboard</span>
      <button onClick={toggleTheme}>
        Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
      </button>
    </nav>
  )
}