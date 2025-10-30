
import React, { useEffect, useState } from 'react';

interface ConfettiProps {
  show: boolean;
}

const confettiColors = ['#f9a8d4', '#c4b5fd', '#a78bfa', '#fde047', '#6ee7b7'];
const confettiCount = 50;

const Confetti: React.FC<ConfettiProps> = ({ show }) => {
  // Fix: Changed JSX.Element to React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
  const [pieces, setPieces] = useState<React.ReactElement[]>([]);

  useEffect(() => {
    if (show) {
      const newPieces = Array.from({ length: confettiCount }).map((_, i) => {
        const style: React.CSSProperties = {
          left: `${Math.random() * 100}%`,
          backgroundColor: confettiColors[Math.floor(Math.random() * confettiColors.length)],
          animationDelay: `${Math.random() * 2}s`,
          transform: `rotate(${Math.random() * 360}deg)`,
          width: `${Math.floor(Math.random() * 6) + 8}px`,
          height: `${Math.floor(Math.random() * 6) + 8}px`,
        };
        return <div key={i} className="confetti" style={style}></div>;
      });
      setPieces(newPieces);
    } else {
      setPieces([]);
    }
  }, [show]);

  if (!show) return null;

  return (
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-50">
      {pieces}
    </div>
  );
};

export default Confetti;
