import useInternForm from '../hooks/useInternForm'
import { useInterns } from '../contexts/intern-context'

export default function AddInternForm() {
  const { form, error, handleChange, handleReset, isValid } = useInternForm()
  const { addIntern, interns } = useInterns()

  function handleSubmit(): void {
    if (!isValid()) return
    addIntern({ id: interns.length + 1, ...form })
    handleReset()
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', background: '#f9f9f9', padding: '16px', border: '1px solid #ddd', color: '#000' }}>
      {error && <p style={{ color: 'red', margin: 0, fontWeight: 'bold' }}>{error}</p>}
      
      <input name="name" type="text" value={form.name} onChange={handleChange} placeholder="Intern Name" style={{ padding: '8px' }} />
      <input name="score" type="number" value={form.score} onChange={handleChange} placeholder="Score (0-100)" style={{ padding: '8px' }} />
      
      <div>
        <input name="isPresent" type="checkbox" checked={form.isPresent} onChange={handleChange} id="present-check" />
        <label htmlFor="present-check"> Present Today</label>
      </div>

      <select name="role" value={form.role} onChange={handleChange} style={{ padding: '8px' }}>
        <option value="Frontend">Frontend</option>
        <option value="Backend">Backend</option>
        <option value="Fullstack">Fullstack</option>
      </select>

      <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
        <button onClick={handleSubmit} style={{ background: '#4f46e5', color: '#fff', padding: '8px 16px', border: 'none', cursor: 'pointer' }}>Add Intern</button>
        <button onClick={handleReset} style={{ padding: '8px 16px', cursor: 'pointer' }}>Reset Form</button>
      </div>
    </div>
  )
}