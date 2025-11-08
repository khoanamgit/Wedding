import { useEffect, useState } from 'react';
import './RosePetals.css';

const RosePetals = () => {
  const [petals, setPetals] = useState([]);

  useEffect(() => {
    // Tạo 20 cánh hoa với properties ngẫu nhiên
    const newPetals = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100, // vị trí x ngẫu nhiên (%)
      animationDuration: 10 + Math.random() * 10, // 10-20s
      animationDelay: Math.random() * 5, // delay 0-5s
      size: 15 + Math.random() * 15, // 15-30px
      opacity: 0.4 + Math.random() * 0.4, // 0.4-0.8
      rotateDirection: Math.random() > 0.5 ? 1 : -1
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div className="rose-petals-container">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="rose-petal"
          style={{
            left: `${petal.left}%`,
            animationDuration: `${petal.animationDuration}s`,
            animationDelay: `${petal.animationDelay}s`,
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            opacity: petal.opacity,
            '--rotate-direction': petal.rotateDirection
          }}
        />
      ))}
    </div>
  );
};

export default RosePetals;

