import { ACTION_LABELS } from '../strategy';
import './FeedbackBanner.css';

export default function FeedbackBanner({ correct, correctAction, onNext }) {
  if (!correctAction) return null;

  return (
    <div className={`feedback-banner ${correct ? 'feedback-banner--correct' : 'feedback-banner--wrong'}`}>
      <span className="feedback-banner__icon">{correct ? '✓' : '✗'}</span>
      <span className="feedback-banner__text">
        {correct
          ? 'Correct!'
          : `Incorrect — correct play is ${ACTION_LABELS[correctAction]}`}
      </span>
      <button className="feedback-banner__next" onClick={onNext}>
        Next Hand →
      </button>
    </div>
  );
}
