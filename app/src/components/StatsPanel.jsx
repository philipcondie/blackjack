import './StatsPanel.css';

function pct(correct, total) {
  if (total === 0) return '—';
  return `${Math.round((correct / total) * 100)}%`;
}

export default function StatsPanel({ stats }) {
  const { total, correct, streak, byType } = stats;

  const categories = [
    { key: 'hard', label: 'Hard Totals' },
    { key: 'soft', label: 'Soft Totals' },
    { key: 'pair', label: 'Pairs' },
  ];

  return (
    <div className="stats-panel">
      <div className="stats-panel__header">Session Stats</div>

      <div className="stats-panel__summary">
        <div className="stats-panel__big">
          <span className="stats-panel__big-num">{pct(correct, total)}</span>
          <span className="stats-panel__big-label">Accuracy</span>
        </div>
        <div className="stats-panel__big">
          <span className="stats-panel__big-num">{total}</span>
          <span className="stats-panel__big-label">Hands</span>
        </div>
        <div className="stats-panel__big">
          <span className="stats-panel__big-num">{streak}</span>
          <span className="stats-panel__big-label">Streak</span>
        </div>
      </div>

      <div className="stats-panel__breakdown">
        {categories.map(({ key, label }) => {
          const s = byType[key];
          const accuracy = s.total === 0 ? null : s.correct / s.total;
          return (
            <div key={key} className="stats-panel__row">
              <span className="stats-panel__row-label">{label}</span>
              <div className="stats-panel__bar-wrap">
                <div
                  className="stats-panel__bar"
                  style={{ width: accuracy != null ? `${accuracy * 100}%` : '0%' }}
                />
              </div>
              <span className="stats-panel__row-pct">{pct(s.correct, s.total)}</span>
            </div>
          );
        })}
      </div>

      <button className="stats-panel__reset" onClick={stats.onReset}>
        Reset Stats
      </button>
    </div>
  );
}
