import './ActionButtons.css';

const BUTTON_CONFIG = {
  H: { label: 'Hit', key: 'H' },
  S: { label: 'Stand', key: 'S' },
  D: { label: 'Double', key: 'D' },
  P: { label: 'Split', key: 'P' },
};

export default function ActionButtons({ allowedActions, onAction, disabled, correctAction, chosenAction }) {
  const showResult = !!correctAction;

  return (
    <div className="action-buttons">
      {allowedActions.map((action) => {
        let state = '';
        if (showResult) {
          if (action === correctAction) state = 'correct';
          else if (action === chosenAction && action !== correctAction) state = 'wrong';
          else state = 'dimmed';
        }

        return (
          <button
            key={action}
            className={`action-btn action-btn--${action.toLowerCase()} ${state ? `action-btn--${state}` : ''}`}
            onClick={() => !disabled && onAction(action)}
            disabled={disabled && !showResult}
          >
            {BUTTON_CONFIG[action].label}
          </button>
        );
      })}
    </div>
  );
}
