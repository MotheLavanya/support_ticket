import React from 'react';
import './Card.css';

/**
 * Card component with glass‑morphism effect.
 * Props:
 *  - title: label text
 *  - value: numeric/value to display
 *  - accentColor: CSS color for the accent bar (e.g., var(--color-primary))
 */
const Card = ({ title, value, accentColor }) => {
  const style = {
    '--accent-color': accentColor,
  };
  return (
    <div className="card" style={style}>
      <div className="card__accent" />
      <div className="card__content">
        <h2 className="card__title">{title}</h2>
        <p className="card__value">{value}</p>
      </div>
    </div>
  );
};

export default Card;
