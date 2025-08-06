import React from 'react';

interface PointsPopupProps {
  show: boolean;
  points: number;
}

const PointsPopup: React.FC<PointsPopupProps> = ({ show, points }) => {
  return (
    <div className={`points-popup ${show ? 'show' : ''}`}>
      <div className="points-popup-icon">🎉</div>
      <div className="points-popup-text">¡Puntos Ganados!</div>
      <div className="points-popup-amount">+{points}</div>
    </div>
  );
};

export default PointsPopup;