import React from 'react';
import { FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './Location.css';

const Location = ({ venue, time, bankInfo }) => {
  const [titleRef, isTitleVisible] = useScrollAnimation({ threshold: 0.2 });
  const [venueRef, isVenueVisible] = useScrollAnimation({ threshold: 0.2 });
  const [bankRef, isBankVisible] = useScrollAnimation({ threshold: 0.2 });

  return (
    <section id="location" className="location">
      <div className="location-content">
        <h2 
          ref={titleRef}
          className={`location-section-title ${isTitleVisible ? 'scroll-fade-in-up' : 'scroll-hidden'}`}
        >
          Bọn mình đợi bạn tại:
        </h2>
        
        <div className="location-main-grid">
          {/* Left Side - Venue Info */}
          <div 
            ref={venueRef}
            className={`venue-section ${isVenueVisible ? 'scroll-fade-in-left' : 'scroll-hidden'}`}
          >
            <div className="venue-info-card">
              <h3 className="venue-name">{venue.name}</h3>
              <p className="venue-elegant-name">{venue.hall}</p>
              <p className="venue-hall-name">Sảnh {venue.hallName || 'MIMOSA'}</p>
              <p className="venue-address">{venue.address}</p>
              <div className="venue-time">
                <FaClock className="time-icon" />
                <span>{time}</span>
              </div>
            </div>
            
            {/* Map placeholder */}
            <div className="venue-map">
              <iframe
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.4448824175407!2d106.7662!3d10.8508!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDUxJzAzLjAiTiAxMDbCsDQ1JzU4LjMiRQ!5e0!3m2!1sen!2s!4v1234567890`}
                width="100%"
                height="300"
                style={{ border: 0, borderRadius: '15px' }}
                allowFullScreen=""
                loading="lazy"
                title="Wedding Venue Map"
              ></iframe>
            </div>
          </div>

          {/* Right Side - Couple Info with Bank Details */}
          <div 
            ref={bankRef}
            className={`couple-bank-section ${isBankVisible ? 'scroll-fade-in-right' : 'scroll-hidden'}`}
          >
            {bankInfo && bankInfo.map((account, index) => (
              <div key={index} className="person-card">
                <div className="person-avatar">
                  <img 
                    src={account.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(account.name)}&size=200&background=ffc5d3&color=fff&bold=true`} 
                    alt={account.role} 
                  />
                </div>
                <h4 className="person-role">{account.role}</h4>
                <h3 className="person-name">{account.name}</h3>
                
                <div className="qr-code">
                  {account.qrCode ? (
                    <img src={account.qrCode} alt="QR Code" />
                  ) : (
                    <div className="qr-placeholder">
                      <div className="qr-grid">
                        {[...Array(64)].map((_, i) => (
                          <div key={i} className={`qr-dot ${Math.random() > 0.5 ? 'filled' : ''}`}></div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="bank-details">
                  <p className="bank-account">STK: {account.accountNumber}</p>
                  <p className="bank-name">{account.bank}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
