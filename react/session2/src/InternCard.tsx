/* SEPARATE INTERFACE DEFINITION
Why define the interface separately instead of inline? 
It decouples the data shape from the implementation. If another file (like an API fetcher 
or a parent Dashboard) needs to know what an InternCard expects, you can export this 
interface and share it. Inline typing traps the definition inside the function signature.
*/
export interface InternCardProps {
  name:      string
  score:     number
  isPresent: boolean
}

function InternCard({ name, score, isPresent }: InternCardProps) {
  /* THE READ-ONLY RULE
  React enforces a strict One-Way Data Flow (Top-Down). A component MUST act like a pure 
  function with respect to its props. If you mutate `score = score + 10` here, React's 
  Virtual DOM loses track of the true state, causing silent UI desyncs and impossible-to-trace bugs.
  Always derive a new constant instead of mutating the input.
  */
  const adjustedScore: number = score >= 90 ? score : score + 5

  return (
    <div className="card" style={{ border: '1px solid #ccc', padding: '1rem', margin: '1rem 0' }}>
      <h2>{name}</h2>
      <p>Original score: {score}</p>
      <p>Adjusted score: {adjustedScore}</p>
      <p>{isPresent ? 'Present' : 'Absent'}</p>
    </div>
  )
}

export default InternCard