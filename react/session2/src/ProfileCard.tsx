/* OPTIONAL PROPS 
The `?` tells the TypeScript compiler that the parent component is not required to pass this prop. 
However, if a prop is missing, its value becomes `undefined`. We use ES6 default parameters 
(e.g., name = 'Unknown') to guarantee the component always has valid data to render, preventing crashes.

 ARRAY DEFAULTS
If you remove `skills = []` and a parent doesn't pass the skills prop, `skills` is `undefined`.
Calling `undefined.length` throws a fatal TypeError and completely crashes the React application. 
Always default optional arrays to `[]` and objects to `{}`.
 */
interface ProfileCardProps {
  name?:   string
  role?:   string
  score?:  number
  skills?: string[]
}

function ProfileCard({
  name   = 'Unknown',
  role   = 'Intern',
  score  = 0,
  skills = [],
}: ProfileCardProps) {
  return (
    <div className="card" style={{ border: '1px solid #000', padding: '1rem', margin: '1rem 0' }}>
      <h2>{name}</h2>
      <p>Role: {role}</p>
      <p>Score: {score}</p>
      {skills.length > 0 && (
        <ul>
          {skills.map((skill: string, index: number) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default ProfileCard