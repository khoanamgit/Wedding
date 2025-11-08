import { useEffect, useState } from 'react';
import './FloatingHearts.css';

const FloatingHearts = () => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    // Tạo 15 trái tim nhỏ floating
    const newHearts = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      animationDuration: 8 + Math.random() * 6, // 8-14s
      animationDelay: Math.random() * 5,
      size: 10 + Math.random() * 20, // 10-30px
      opacity: 0.3 + Math.random() * 0.3 // 0.3-0.6
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className="floating-hearts-container">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="floating-heart-icon"
          style={{
            left: `${heart.left}%`,
            animationDuration: `${heart.animationDuration}s`,
            animationDelay: `${heart.animationDelay}s`,
            fontSize: `${heart.size}px`,
            opacity: heart.opacity
          }}
        >
          ♥
        </div>
      ))}
    </div>
  );
};

export default FloatingHearts;

