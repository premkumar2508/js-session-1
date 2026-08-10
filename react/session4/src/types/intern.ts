export interface Intern {
  id: number;
  name: string;
  score: number;
  role: string;
  isPresent: boolean;
}

export type InternFormState = Omit<Intern, 'id'>;