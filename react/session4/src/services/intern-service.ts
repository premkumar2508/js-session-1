import type { Intern, InternFormState } from '../types/intern'

// Creates a new Intern object from form data (ID injected for testability)
export function createIntern(form: InternFormState, generateId: () => number = Date.now): Intern {
  return {
    id: generateId(),
    name: form.name.trim(),
    score: Math.round(form.score),
    isPresent: form.isPresent,
    role: form.role,
  }
}

// Returns an error string, or null if valid
export function validateInternForm(form: InternFormState): string | null {
  if (!form.name.trim()) return 'Name is required'
  if (form.score < 0 || form.score > 100) return 'Score must be 0–100'
  return null
}

// Returns the average score, or 0 for an empty list
export function calculateAverageScore(interns: Intern[]): number {
  if (interns.length === 0) return 0;
  const sum = interns.reduce((total, intern) => total + intern.score, 0);
  return Math.round(sum / interns.length);
}

// Returns Pass/Fail based on score
export function getScoreLabel(score: number): 'Pass' | 'Fail' {
  return score >= 50 ? 'Pass' : 'Fail'
}

// Filters interns by name or role
export function filterInterns(interns: Intern[], query: string): Intern[] {
  if (!query) return interns;
  const lowerQuery = query.toLowerCase();
  return interns.filter(i => 
    i.name.toLowerCase().includes(lowerQuery) || 
    i.role.toLowerCase().includes(lowerQuery)
  );
}