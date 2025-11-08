import React from 'react';
import { FaHeart } from 'react-icons/fa';
import './Footer.css';

const Footer = ({ coupleNames }) => {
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
    <footer className="footer">
      <div className="footer-content">
        <h3 className="footer-names">
          <span className="footer-names-desktop">{coupleNames}</span>
          <span className="footer-names-mobile">
            <span className="footer-groom-name">{groom}</span>
            <span className="footer-name-separator">&</span>
            <span className="footer-bride-name">{bride}</span>
          </span>
        </h3>
        <p className="footer-tagline">STORIES</p>
        <div className="footer-heart">
          <FaHeart />
        </div>
        <p className="footer-copyright">
          © {new Date().getFullYear()} - Made with <FaHeart className="inline-heart" /> for our special day
        </p>
      </div>
    </footer>
  );
};

export default Footer;

