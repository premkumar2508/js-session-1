/*Ironclad Rule for && vs Ternary
- Use `&&` short-circuit when you either render an element or absolutely nothing at all (If True -> Show, If False -> Null).
- Use a Ternary operator when you must display one of two distinct structural paths (If True -> Show Option A, If False -> Show Option B).
*/
function InternCard() {
  const name:      string  = 'Amit'
  const score:     number  = 45
  const isPresent: boolean = false

  return (
    <div className="intern-card">
      <h2>{name}</h2>
      <p style={{ color: score >= 50 ? 'green' : 'red' }}>
        Score: {score} — {score >= 50 ? 'Pass' : 'Fail'}
      </p>
      {score >= 90 && <span>Top Performer</span>}
      {isPresent ? <p>Present today</p> : <p>Absent today</p>}
    </div>
  )
}

export default InternCard