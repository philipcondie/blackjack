import Card from './Card';
import './Hand.css';

export default function Hand({ cards, label, total, isSoft, faceDown = false }) {
  return (
    <div className="hand">
      {label && <div className="hand__label">{label}</div>}
      <div className="hand__cards">
        {cards.map((card, i) => (
          <Card key={i} card={card} faceDown={faceDown && i === 1} />
        ))}
      </div>
      {total != null && (
        <div className="hand__total">
          {isSoft ? `Soft ${total}` : total}
        </div>
      )}
    </div>
  );
}
