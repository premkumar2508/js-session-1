export default function InternRow({ id, name, score, onRemove }: { id: number, name: string, score: number, onRemove: (id: number) => void }) {
  return (
    <div>
      <span>{name} — {score}</span>
      <button onClick={() => onRemove(id)}>Remove</button>
    </div>
  )
}