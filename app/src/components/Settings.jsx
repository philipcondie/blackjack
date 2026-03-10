import './Settings.css';

const MODES = [
  { id: 1, label: 'Hit / Stand' },
  { id: 2, label: 'Hit / Stand / Double' },
  { id: 3, label: 'Hit / Stand / Double / Split' },
];

const FOCUS_OPTIONS = [
  { id: 'all',  label: 'All Hands' },
  { id: 'hard', label: 'Hard Totals' },
  { id: 'soft', label: 'Soft Totals' },
  { id: 'pair', label: 'Pairs Only' },
];

const DECK_OPTIONS = [1, 2, 6, 8];

export default function Settings({ settings, onChange }) {
  const { mode, focus, decks, dealerHitsSoft17 } = settings;

  // Pairs focus only available in mode 3
  const focusOptions = mode < 3
    ? FOCUS_OPTIONS.filter(f => f.id !== 'pair')
    : FOCUS_OPTIONS;

  function set(key, value) {
    let updates = { [key]: value };
    // If mode drops below 3 and focus is pair, reset focus
    if (key === 'mode' && value < 3 && focus === 'pair') {
      updates.focus = 'all';
    }
    onChange({ ...settings, ...updates });
  }

  return (
    <div className="settings">
      <div className="settings__group">
        <label className="settings__label">Mode</label>
        <div className="settings__options">
          {MODES.map(m => (
            <button
              key={m.id}
              className={`settings__option ${mode === m.id ? 'settings__option--active' : ''}`}
              onClick={() => set('mode', m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="settings__group">
        <label className="settings__label">Focus</label>
        <div className="settings__options">
          {focusOptions.map(f => (
            <button
              key={f.id}
              className={`settings__option ${focus === f.id ? 'settings__option--active' : ''}`}
              onClick={() => set('focus', f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="settings__row">
        <div className="settings__group settings__group--inline">
          <label className="settings__label">Decks</label>
          <div className="settings__options">
            {DECK_OPTIONS.map(d => (
              <button
                key={d}
                className={`settings__option settings__option--small ${decks === d ? 'settings__option--active' : ''}`}
                onClick={() => set('decks', d)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="settings__group settings__group--inline">
          <label className="settings__label">Dealer soft 17</label>
          <div className="settings__options">
            <button
              className={`settings__option settings__option--small ${dealerHitsSoft17 ? 'settings__option--active' : ''}`}
              onClick={() => set('dealerHitsSoft17', true)}
            >
              Hits
            </button>
            <button
              className={`settings__option settings__option--small ${!dealerHitsSoft17 ? 'settings__option--active' : ''}`}
              onClick={() => set('dealerHitsSoft17', false)}
            >
              Stands
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
