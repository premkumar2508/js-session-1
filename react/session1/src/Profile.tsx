/* 
TSX EXPRESSION {} VS TSX STATEMENT
An expression evaluates to a singular immediate value (e.g., calculations, map invocations, string mutations). 
Because the engine must map every TSX node directly to a `React.createElement()` call value, 
statements like 'if' and 'for' are illegal inside TSX because they return nothing. */
function Profile() {
  const name:     string = 'Rahul'
  const role:     string = 'Intern'
  const score:    number = 92
  const joinDate: string = '2026-06-30'
  const avatarUrl: string = 'https://i.pravatar.cc/100'
  const altText:   string = `Avatar of ${name}`

  return (
    <div>
      <h2>{name}</h2>
      <p>Role: {role}</p>
      <p>Score: {score} / 100</p>
      <p>Name uppercase: {name.toUpperCase()}</p>
      <p>Score doubled: {score * 2}</p>
      <p>Joined: {new Date(joinDate).toDateString()}</p>
      
      {/* Attribute Expression: width="100" maps the string literal "100" into the DOM node. 
          width={100} passes the literal primitive *number* 100, which is mandatory for type-safe attribute matching. */}
      <img src={avatarUrl} alt={altText} width={100} />
    </div>
  )
}

export default Profile