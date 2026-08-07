const ROLE_LABELS: Record<string, string> = {
  Frontend: 'Frontend Developer',
  Backend: 'Backend Developer',
  Fullstack: 'Fullstack Developer',
};

export function getRoleLabel(role: string): string {
  return ROLE_LABELS[role] ?? 'Unknown';
}

// What happens when a new role needs to be added? 
// You simply add a new key-value pair to the ROLE_LABELS object. It's much cleaner than adding another `else if` block, and the function logic never has to change.