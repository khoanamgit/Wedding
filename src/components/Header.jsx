import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Header.css';

const Header = ({ coupleNames, weddingDate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-content">
        <button 
          className="hamburger-btn" 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
        
        <nav className={`nav-menu ${menuOpen ? 'open' : ''}`}>
          <a href="#love-story" className="nav-link" onClick={handleLinkClick}>
            Câu chuyện
          </a>
          <a href="#gallery" className="nav-link" onClick={handleLinkClick}>
            Thư viện
          </a>
          <a href="#messages" className="nav-link" onClick={handleLinkClick}>
            Gửi gắm
          </a>
          <a href="#location" className="nav-link" onClick={handleLinkClick}>
            Thông tin
          </a>
        </nav>
        
        {menuOpen && (
          <div className="menu-overlay" onClick={() => setMenuOpen(false)} />
        )}
      </div>
    </header>
  );
};

export default Header;

