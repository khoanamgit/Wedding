import React, { useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './Gallery.css';

const Gallery = ({ photos }) => {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [titleRef, isTitleVisible] = useScrollAnimation({ threshold: 0.2 });

  return (
    <section id="gallery" className="gallery">
      <div className="gallery-content">
        <h2 
          ref={titleRef}
          className={`section-title ${isTitleVisible ? 'scroll-fade-in-up' : 'scroll-hidden'}`}
        >
          Ảnh cưới của tụi mình nè!
        </h2>
        
        <div className="gallery-grid">
          {photos.map((photo, index) => (
            <GalleryItem 
              key={index} 
              photo={photo}
              index={index}
              onClick={() => setSelectedPhoto(photo)}
            />
          ))}
        </div>
      </div>
      
      {selectedPhoto && (
        <div className="lightbox" onClick={() => setSelectedPhoto(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setSelectedPhoto(null)}>
              <FaTimes />
            </button>
            <img src={selectedPhoto} alt="Selected" />
          </div>
        </div>
      )}
    </section>
  );
};

const GalleryItem = ({ photo, index, onClick }) => {
  const [itemRef, isVisible] = useScrollAnimation({ threshold: 0.1 });
  
  // Tạo pattern kích thước đặc biệt cho một số ảnh
  const getItemClass = (idx) => {
    // Mỗi 7 ảnh có 1 ảnh lớn (wide hoặc tall)
    if (idx % 7 === 0) return 'gallery-item wide';
    if (idx % 7 === 3) return 'gallery-item tall';
    return 'gallery-item';
  };
  
  return (
    <div 
      ref={itemRef}
      className={`${getItemClass(index)} ${isVisible ? 'scroll-scale-in' : 'scroll-hidden'}`}
      onClick={onClick}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="gallery-image-wrapper">
        <img src={photo} alt={`Wedding photo ${index + 1}`} />
      </div>
      <div className="gallery-overlay">
        <div className="overlay-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
          </svg>
        </div>
        <span className="overlay-text">Xem chi tiết</span>
      </div>
    </div>
  );
};

export default Gallery;

