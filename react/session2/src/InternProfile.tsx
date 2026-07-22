/*SHARED DATA INTERFACES
Defining `Intern` separately models the actual business entity (the database row). 
`InternProfileProps` models what the component needs. By linking them, if the backend adds 
a new field to the Intern object (like `email`), you update the `Intern` interface once, 
and every component using it gets strict type-checking instantly.
*/
export interface Intern {
  id:        number
  name:      string
  score:     number
  isPresent: boolean
  skills:    string[]
}

interface InternProfileProps {
  intern: Intern
}

function InternProfile({ intern }: InternProfileProps) {
  return (
    <div className="card" style={{ border: '1px solid #00f', padding: '1rem', margin: '1rem 0' }}>
      <h2>{intern.name}</h2>
      <p>Score: {intern.score}</p>
      <p>{intern.isPresent ? 'Present' : 'Absent'}</p>
      <ul>
        {intern.skills.map((skill: string, index: number) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  )
}

export default InternProfile