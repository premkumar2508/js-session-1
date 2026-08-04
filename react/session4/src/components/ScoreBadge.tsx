export const getScoreLabel = (score: number) => (score >= 50 ? 'Pass' : 'Fail');

export default function ScoreBadge({ score }: { score: number }) {
  const label = getScoreLabel(score);
  const color = score >= 50 ? 'green' : 'red';

  return (
    <span 
      data-testid="score-badge" 
      style={{ backgroundColor: color, color: 'white', padding: '2px 6px', borderRadius: '4px', marginLeft: '8px' }}
    >
      {label}
    </span>
  );
}