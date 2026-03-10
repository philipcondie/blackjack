import { HARD_STRATEGY, SOFT_STRATEGY, PAIR_STRATEGY, ACTION_COLORS } from '../strategy';
import './StrategyChart.css';

const DEALER_LABELS = ['2','3','4','5','6','7','8','9','10','A'];

function Cell({ action }) {
  return (
    <td
      className="chart-cell"
      style={{ background: ACTION_COLORS[action], color: '#fff' }}
      title={action}
    >
      {action}
    </td>
  );
}

function Table({ title, rows, rowLabels }) {
  return (
    <div className="chart-table-wrap">
      <div className="chart-section-title">{title}</div>
      <table className="chart-table">
        <thead>
          <tr>
            <th className="chart-th chart-th--corner">You \ Dealer</th>
            {DEALER_LABELS.map(d => (
              <th key={d} className="chart-th">{d}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rowLabels.map((label, i) => (
            <tr key={label}>
              <td className="chart-row-label">{label}</td>
              {rows[i].map((action, j) => (
                <Cell key={j} action={action} />
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function StrategyChart() {
  // Hard totals: 5-16 (17+ always stand)
  const hardRows = [];
  const hardLabels = [];
  for (let t = 5; t <= 16; t++) {
    hardLabels.push(String(t));
    hardRows.push(HARD_STRATEGY[t]);
  }

  // Soft totals: A,2 to A,9
  const softRows = [];
  const softLabels = [];
  for (let k = 2; k <= 9; k++) {
    softLabels.push(`A,${k}`);
    softRows.push(SOFT_STRATEGY[k]);
  }

  // Pairs
  const pairRows = [];
  const pairLabels = [];
  const pairKeys = [2,3,4,5,6,7,8,9,10,11];
  for (const k of pairKeys) {
    pairLabels.push(k === 11 ? 'A,A' : `${k},${k}`);
    pairRows.push(PAIR_STRATEGY[k]);
  }

  return (
    <div className="strategy-chart">
      <div className="chart-legend">
        {[['H','Hit'],['S','Stand'],['D','Double'],['P','Split']].map(([a,l]) => (
          <span key={a} className="chart-legend-item">
            <span className="chart-legend-swatch" style={{ background: ACTION_COLORS[a] }} />
            {l}
          </span>
        ))}
      </div>

      <Table title="Hard Totals" rows={hardRows} rowLabels={hardLabels} />
      <div className="chart-stand-note">Hard 17+ → Always Stand</div>
      <Table title="Soft Totals" rows={softRows} rowLabels={softLabels} />
      <Table title="Pairs" rows={pairRows} rowLabels={pairLabels} />
    </div>
  );
}
