import { useState } from 'react'

interface FormState { name: string; score: number; isPresent: boolean; role: string }
const initialForm: FormState = { name: '', score: 0, isPresent: true, role: 'Frontend' }

/* OBJECT SPREADING
If you only wrote `setForm({ name: e.target.value })`, React completely replaces the old object. 
You would instantly delete `score`, `isPresent`, and `role` from memory. The spread operator 
`prev` copies the existing data first, ensuring you only overwrite the specific property you target.
*/
function InternObjectForm() {
  const [form, setForm] = useState<FormState>(initialForm)

  function handleNameChange(e: React.ChangeEvent<HTMLInputElement>): void {
    setForm(prev => ({ ...prev, name: e.target.value }))
  }
  function handleScoreChange(e: React.ChangeEvent<HTMLInputElement>): void {
    setForm(prev => ({ ...prev, score: Number(e.target.value) }))
  }
  function handlePresentChange(e: React.ChangeEvent<HTMLInputElement>): void {
    setForm(prev => ({ ...prev, isPresent: e.target.checked }))
  }
  function handleRoleChange(e: React.ChangeEvent<HTMLSelectElement>): void {
    setForm(prev => ({ ...prev, role: e.target.value }))
  }

  return (
    <div style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
      <input type="text" value={form.name} onChange={handleNameChange} placeholder="Name" />
      <input type="number" value={form.score} onChange={handleScoreChange} placeholder="Score" />
      <input type="checkbox" checked={form.isPresent} onChange={handlePresentChange} /> <label>Present</label>
      <select value={form.role} onChange={handleRoleChange}>
        <option value="Frontend">Frontend</option>
        <option value="Backend">Backend</option>
        <option value="Fullstack">Fullstack</option>
      </select>
      <p>Name: {form.name} | Score: {form.score} | Present: {form.isPresent ? 'Yes' : 'No'} | Role: {form.role}</p>
      <button onClick={() => setForm(initialForm)}>Reset</button>
    </div>
  )
}
export default InternObjectForm