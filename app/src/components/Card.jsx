import './Card.css';

const RED_SUITS = ['♥', '♦'];

export default function Card({ card, faceDown = false }) {
  if (faceDown) {
    return <div className="card card--back" />;
  }

  const isRed = RED_SUITS.includes(card.suit);

  return (
    <div className={`card ${isRed ? 'card--red' : 'card--black'}`}>
      <span className="card__rank-top">{card.rank}</span>
      <span className="card__suit">{card.suit}</span>
      <span className="card__rank-bottom">{card.rank}</span>
    </div>
  );
}
