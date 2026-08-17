export default function ProgressBar({ current, total }) {
  const percentage = total ? Math.round((current / total) * 100) : 0;

  return (
    <div className="progress">
      <div className="progress-meta">
        <span>Question {current} of {total}</span>
        <strong>{percentage}%</strong>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${percentage}%` }} />
      </div>
    </div>
  );
}
