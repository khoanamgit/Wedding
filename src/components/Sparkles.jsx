import { useEffect, useState } from 'react';
import './Sparkles.css';

const Sparkles = () => {
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    // Tạo 30 sparkles nhấp nháy
    const newSparkles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      animationDuration: 1 + Math.random() * 2, // 1-3s
      animationDelay: Math.random() * 3,
      size: 2 + Math.random() * 4 // 2-6px
    }));
    setSparkles(newSparkles);
  }, []);

  return (
    <div className="sparkles-container">
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="sparkle"
          style={{
            top: `${sparkle.top}%`,
            left: `${sparkle.left}%`,
            animationDuration: `${sparkle.animationDuration}s`,
            animationDelay: `${sparkle.animationDelay}s`,
            width: `${sparkle.size}px`,
            height: `${sparkle.size}px`
          }}
        />
      ))}
    </div>
  );
};

export default Sparkles;

