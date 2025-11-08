import React, { useState, useEffect } from 'react';
import InvitationPopup from './InvitationPopup';
import './Hero.css';

const Hero = ({ weddingDate, venue, coupleNames, weddingData }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  const [showInvitation, setShowInvitation] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = new Date(weddingDate) - new Date();
      
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    };

    const timer = setInterval(calculateTimeLeft, 1000);
    calculateTimeLeft();

    return () => clearInterval(timer);
  }, [weddingDate]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    const day = days[date.getDay()];
    const dateNum = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
      return `${day}, ${dateNum}.${month}.${year}`;
  };

  const handleOpenInvitation = () => {
    setShowInvitation(true);
  };

  const handleCloseInvitation = () => {
    setShowInvitation(false);
  };

  // Tách tên cô dâu chú rể
  const splitNames = () => {
    const parts = coupleNames.split('&').map(name => name.trim());
    return {
      groom: parts[0] || '',
      bride: parts[1] || ''
    };
  };

  const { groom, bride } = splitNames();

  return (
    <>
      <InvitationPopup 
        isOpen={showInvitation} 
        onClose={handleCloseInvitation}
        weddingData={weddingData}
      />
      
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="couple-names-hero">
            <span className="couple-names-desktop">{coupleNames}</span>
            <span className="couple-names-mobile">
              <span className="groom-name">{groom}</span>
              <span className="name-separator">&</span>
              <span className="bride-name">{bride}</span>
            </span>
          </h1>
          <p className="hero-tagline">STORIES</p>
          
          <button className="invitation-btn" onClick={handleOpenInvitation}>
            Nhận thiệp
          </button>
        
            <h2 className="hero-title">Về Một Nhà</h2>
            <p className="hero-date">{formatDate(weddingDate)}</p>
        
        <div className="countdown">
          <div className="countdown-item">
            <span className="countdown-number">{timeLeft.days.toString().padStart(2, '0')}</span>
            <span className="countdown-label">Ngày</span>
          </div>
          <span className="countdown-separator">:</span>
          <div className="countdown-item">
            <span className="countdown-number">{timeLeft.hours.toString().padStart(2, '0')}</span>
            <span className="countdown-label">Giờ</span>
          </div>
          <span className="countdown-separator">:</span>
          <div className="countdown-item">
            <span className="countdown-number">{timeLeft.minutes.toString().padStart(2, '0')}</span>
            <span className="countdown-label">Phút</span>
          </div>
          <span className="countdown-separator">:</span>
          <div className="countdown-item">
            <span className="countdown-number">{timeLeft.seconds.toString().padStart(2, '0')}</span>
            <span className="countdown-label">Giây</span>
          </div>
        </div>
        </div>
        <div className="hero-curve"></div>
      </section>
    </>
  );
};

export default Hero;

