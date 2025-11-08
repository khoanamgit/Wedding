import { useEffect, useState } from 'react';
import './MouseFollowEffect.css';

const MouseFollowEffect = () => {
  const [trails, setTrails] = useState([]);
  const [nextId, setNextId] = useState(0);

  useEffect(() => {
    let throttleTimer = null;

    const handleMouseMove = (e) => {
      if (throttleTimer) return;
      
      throttleTimer = setTimeout(() => {
        const newTrail = {
          id: nextId,
          x: e.clientX,
          y: e.clientY
        };
        
        setTrails(prev => [...prev.slice(-20), newTrail]); // Keep last 20
        setNextId(prev => prev + 1);
        throttleTimer = null;
      }, 50);
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (throttleTimer) clearTimeout(throttleTimer);
    };
  }, [nextId]);

  return (
    <div className="mouse-trail-container">
      {trails.map((trail) => (
        <div
          key={trail.id}
          className="trail-heart"
          style={{
            left: `${trail.x}px`,
            top: `${trail.y}px`
          }}
        >
          ♥
        </div>
      ))}
    </div>
  );
};

export default MouseFollowEffect;

