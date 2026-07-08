/*
TERNARY VS IF STATEMENTS IN REACT
Use a Ternary operator when you need to dynamically toggle between two inline outputs 
directly inside the layout return block. Use a classic 'if' statement outside the return block 
when you want to return an entirely different component layout altogether based on a state threshold.
*/
function ScoreCard() {
  const name:  string = 'Priya'
  const score: number = 78

  return (
    <div>
      <h2>{name}</h2>
      <p>{score >= 50 ? 'Pass' : 'Fail'}</p>
      <p style={{ color: score >= 50 ? 'green' : 'red' }}>
        Score: {score}
      </p>
      {score >= 90
        ? <span>Top Performer</span>
        : <span>Keep it up!</span>
      }
    </div>
  )
}

export default ScoreCard