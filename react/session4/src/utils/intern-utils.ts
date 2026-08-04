// src/utils/intern-utils.ts
export interface Intern {
  id: string | number;
  name: string;
  role: string;
  score: number;
  isPresent: boolean;
}

export function filterInterns(interns: Intern[], searchTerm: string): Intern[] {
  if (!searchTerm.trim()) return interns;
  const lowerTerm = searchTerm.toLowerCase();
  return interns.filter(
    (intern) =>
      intern.name.toLowerCase().includes(lowerTerm) ||
      intern.role.toLowerCase().includes(lowerTerm)
  );
}