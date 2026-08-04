import { useState,useEffect } from 'react'
import type { Intern } from '../types/intern'

export function useInternRepository(initialData: Intern[] = []) {
  const [interns, setInterns] = useState<Intern[]>(initialData)
  const [isLoading, setIsLoading] = useState(true)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 800)
    return () => clearTimeout(timer)
  }, [])
  const add = (intern: Intern): void => setInterns(prev => [...prev, intern])
  const remove = (id: number): void => setInterns(prev => prev.filter(i => i.id !== id))
  const update = (intern: Intern): void => setInterns(prev => prev.map(i => i.id === intern.id ? intern : i))

  return { interns, isLoading, add, remove, update }
}