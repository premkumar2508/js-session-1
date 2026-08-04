import ScoreBadge from './ScoreBadge';

export default function InternRow({ id, name, score, onRemove }: { id: number, name: string, score: number, onRemove: (id: number) => void }) {
  return (
    <div>
      <span>{name} — {score}</span>
      {/* Changed intern.score to just score */}
      <p>Score: {score} <ScoreBadge score={score} /></p>
      <button onClick={() => onRemove(id)}>Remove</button>
    </div>
  )
}