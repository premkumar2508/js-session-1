// "This file renders the visual form inputs and buttons for adding a new intern."
// Concerns mixed: Pure UI rendering (JSX) and DOM event handling. (If inline validation is present here, it mixes business rules with presentation).

import { useInternForm } from '../hooks/useInternForm'
import { useInterns } from '../contexts/intern-context'

export default function AddInternForm() {
  const { addIntern } = useInterns()
  const { 
    name, setName, 
    score, setScore, 
    role, setRole, 
    isPresent, setIsPresent, 
    submit, error, setError 
  } = useInternForm(addIntern)

  // This wrapper guarantees the form clears after submitting!
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 1. Run the normal hook submission
    submit();

    // 2. Force the form to clear if validation passed
    if (name.trim() !== '' && score >= 0 && score <= 100) {
      setName('');
      setScore(0);
      if (setRole) setRole('Frontend');
      if (setIsPresent) setIsPresent(true);
      if (setError) setError(null);
    }
  }

  return (
    <form onSubmit={handleFormSubmit}>
      <input
        aria-label="Intern Name"
        placeholder="Intern Name"
        value={name}
        onChange={(e) => {
          setName(e.target.value)
          if (error && setError) setError(null) 
        }}
      />
      
      <input
        type="number"
        placeholder="Score (0-100)"
        value={score}
        onChange={(e) => setScore(Number(e.target.value))}
      />

      <select value={role} onChange={(e) => { if (setRole) setRole(e.target.value) }}>
        <option value="Frontend">Frontend</option>
        <option value="Backend">Backend</option>
        <option value="Design">Design</option>
      </select>

      <label>
        <input
          type="checkbox"
          checked={isPresent}
          onChange={(e) => { if (setIsPresent) setIsPresent(e.target.checked) }}
        />
        Present
      </label>
      
      <button type="submit">Add Intern</button>
      
      {error && <span role="alert">{error}</span>}
    </form>
  )
}