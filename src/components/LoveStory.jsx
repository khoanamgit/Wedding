import React from 'react';
import { FaHeart, FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './LoveStory.css';

const LoveStory = ({ story, timeline }) => {
  const [titleRef, isTitleVisible] = useScrollAnimation({ threshold: 0.2 });
  const [storyRef, isStoryVisible] = useScrollAnimation({ threshold: 0.2 });

  return (
    <section id="love-story" className="love-story">
      {/* Decorative Background */}
      <div className="story-background">
        <div className="heart-decoration heart-1">♥</div>
        <div className="heart-decoration heart-2">♥</div>
        <div className="heart-decoration heart-3">♥</div>
      </div>

      <div className="love-story-content">
        <div 
          ref={titleRef}
          className={`story-header ${isTitleVisible ? 'scroll-fade-in-up' : 'scroll-hidden'}`}
        >
          <div className="title-decoration">
            <span className="heart-icon">♥</span>
            <div className="decoration-line"></div>
          </div>
          <h2 className="section-title">Câu chuyện tình yêu</h2>
          <div className="title-decoration reverse">
            <div className="decoration-line"></div>
            <span className="heart-icon">♥</span>
          </div>
        </div>
        
        <div 
          ref={storyRef}
          className={`story-description ${isStoryVisible ? 'scroll-fade-in-up scroll-delay-2' : 'scroll-hidden'}`}
        >
          <FaQuoteLeft className="quote-icon left" />
          <p>{story}</p>
          <FaQuoteRight className="quote-icon right" />
        </div>
        
        <div className="timeline">
          {timeline.map((event, index) => (
            <TimelineItem key={index} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const TimelineItem = ({ event, index }) => {
  const [itemRef, isVisible] = useScrollAnimation({ threshold: 0.2 });
  const isLeft = index % 2 === 0;
  
  return (
    <div 
      ref={itemRef}
      className={`timeline-item ${isLeft ? 'left' : 'right'} ${
        isVisible ? 'scroll-fade-in-up' : 'scroll-hidden'
      }`}
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      {/* Ảnh bên trái cho item left, bên phải cho item right */}
      {event.image && (
        <div className="timeline-image-container">
          <div className="timeline-image">
            <div className="image-frame">
              <img src={event.image} alt={event.description} />
              <div className="image-overlay">
                <FaHeart className="overlay-heart" />
              </div>
            </div>
            <div className="image-border"></div>
          </div>
        </div>
      )}
      
      {/* Center timeline icon */}
      <div className="timeline-center">
        <div className="timeline-icon">
          <FaHeart />
        </div>
        <div className="timeline-line"></div>
      </div>
      
      {/* Content bên phải cho item left, bên trái cho item right */}
      <div className="timeline-content">
        <div className="timeline-card">
          <div className="card-decoration"></div>
          <div className="timeline-date">
            <span className="date-badge">{event.date}</span>
          </div>
          <div className="timeline-description">
            <p>{event.description}</p>
          </div>
          <div className="card-footer">
            <div className="footer-hearts">
              <span>♥</span>
              <span>♥</span>
              <span>♥</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoveStory;

