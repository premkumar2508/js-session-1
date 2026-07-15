import { createContext, useContext, useState, type ReactNode } from 'react'

type Theme = 'light' | 'dark'
interface ThemeContextType { theme: Theme; toggleTheme: () => void }

const ThemeContext = createContext<ThemeContextType | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light')
  function toggleTheme(): void { setTheme(prev => prev === 'light' ? 'dark' : 'light') }
  
  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used inside ThemeProvider')
  return context
}

/*NULL INITIALIZATION & ERROR BOUNDARIES
`createContext(null)` forces TypeScript to acknowledge the context might not exist yet. 
If we provided dummy default data here, a developer could accidentally use `useTheme` outside 
the Provider and receive silent, failing data. By initializing with null and throwing a hard 
error in `useTheme`, we force a fatal crash immediately if the architecture is wired incorrectly.
*/