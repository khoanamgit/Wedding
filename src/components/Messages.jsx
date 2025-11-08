import React, { useState, useEffect, useRef } from 'react';
import { FaHeart, FaPaperPlane, FaQuoteLeft, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import useScrollAnimation from '../hooks/useScrollAnimation';
import './Messages.css';

const Messages = ({ messages: initialMessages }) => {
  const STORAGE_KEY = 'wedding_messages';
  
  // Load messages từ localStorage hoặc dùng initialMessages
  const loadMessages = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.length > 0 ? parsed : initialMessages || [];
      }
    } catch (error) {
      console.error('Lỗi khi load messages:', error);
    }
    return initialMessages || [];
  };

  const [messages, setMessages] = useState(loadMessages);
  const [formData, setFormData] = useState({
    name: '',
    message: ''
  });
  const carouselRef = useRef(null);
  const autoScrollRef = useRef(null);

  // Lưu messages vào localStorage mỗi khi thay đổi
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch (error) {
      console.error('Lỗi khi lưu messages:', error);
    }
  }, [messages]);

  // Auto-scroll carousel với infinite loop seamless
  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel || messages.length === 0) return;

    // Wait for carousel to render
    setTimeout(() => {
      const totalWidth = carousel.scrollWidth;
      const oneSetWidth = totalWidth / 3; // We duplicate 3 times
      carousel.scrollLeft = oneSetWidth; // Start at middle set
    }, 100);

    const startAutoScroll = () => {
      autoScrollRef.current = setInterval(() => {
        const cardWidth = 380; // Card width (350px) + gap (30px average)
        const currentScroll = carousel.scrollLeft;
        const totalWidth = carousel.scrollWidth;
        const oneSetWidth = totalWidth / 3; // We have 3 identical sets
        
        // Infinite loop logic: khi scroll đến cuối set 2, jump về đầu set 2
        if (currentScroll >= oneSetWidth * 2 - cardWidth) {
          // Reset về đầu set thứ 2 (middle set)
          carousel.scrollLeft = oneSetWidth;
        } 
        // Khi scroll về trước đầu set 2, jump về cuối set 2
        else if (currentScroll <= oneSetWidth - cardWidth) {
          // Jump về cuối set thứ 2
          carousel.scrollLeft = oneSetWidth * 2 - cardWidth * 2;
        }
        
        // Scroll tiếp 1 card
        carousel.scrollBy({ left: cardWidth, behavior: 'smooth' });
      }, 3500); // Mỗi 3.5 giây scroll 1 card
    };

    startAutoScroll();

    // Dừng auto-scroll khi hover
    const handleMouseEnter = () => {
      if (autoScrollRef.current) {
        clearInterval(autoScrollRef.current);
      }
    };

    const handleMouseLeave = () => {
      startAutoScroll();
    };

    // Touch support for mobile
    const handleTouchStart = () => {
      if (autoScrollRef.current) {
        clearInterval(autoScrollRef.current);
      }
    };

    const handleTouchEnd = () => {
      setTimeout(() => {
        startAutoScroll();
      }, 3000); // Resume after 3s
    };

    carousel.addEventListener('mouseenter', handleMouseEnter);
    carousel.addEventListener('mouseleave', handleMouseLeave);
    carousel.addEventListener('touchstart', handleTouchStart);
    carousel.addEventListener('touchend', handleTouchEnd);

    return () => {
      if (autoScrollRef.current) {
        clearInterval(autoScrollRef.current);
      }
      carousel.removeEventListener('mouseenter', handleMouseEnter);
      carousel.removeEventListener('mouseleave', handleMouseLeave);
      carousel.removeEventListener('touchstart', handleTouchStart);
      carousel.removeEventListener('touchend', handleTouchEnd);
    };
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.message) {
      const newMessage = {
        name: formData.name,
        message: formData.message,
        date: new Date().toLocaleDateString('vi-VN'),
        timestamp: Date.now()
      };
      
      setMessages([newMessage, ...messages]);
      setFormData({ name: '', message: '' });
      
      // Success animation
      const successMsg = document.createElement('div');
      successMsg.className = 'success-toast';
      successMsg.innerHTML = '💕 Cảm ơn bạn đã gửi lời chúc!';
      document.body.appendChild(successMsg);
      setTimeout(() => successMsg.remove(), 3000);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Manual scroll controls
  const scrollPrev = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ 
        left: -carouselRef.current.clientWidth, 
        behavior: 'smooth' 
      });
    }
  };

  const scrollNext = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ 
        left: carouselRef.current.clientWidth, 
        behavior: 'smooth' 
      });
    }
  };

  const [titleRef, isTitleVisible] = useScrollAnimation({ threshold: 0.2 });
  const [formRef, isFormVisible] = useScrollAnimation({ threshold: 0.2 });

  return (
    <section id="messages" className="messages">
      <div className="messages-background">
        <div className="floating-heart heart-1">♥</div>
        <div className="floating-heart heart-2">♥</div>
        <div className="floating-heart heart-3">♥</div>
      </div>
      
      <div className="messages-content">
        <div 
          ref={titleRef}
          className={`section-header ${isTitleVisible ? 'scroll-fade-in-up' : 'scroll-hidden'}`}
        >
          <h2 className="messages-section-title">Gửi gắm đến bọn mình</h2>
          <p className="section-subtitle">
            Những lời chúc phúc của bạn sẽ là món quà tinh thần quý giá nhất dành cho chúng mình ❤️
          </p>
        </div>
        
        <div 
          ref={formRef}
          className={`messages-form-container ${isFormVisible ? 'scroll-fade-in-up scroll-delay-2' : 'scroll-hidden'}`}
        >
          <div className="form-decoration">
            <div className="decoration-heart">♥</div>
            <div className="decoration-line"></div>
          </div>
          
          <form className="message-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Tên của bạn</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Nhập tên của bạn..."
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Lời chúc</label>
              <textarea
                id="message"
                name="message"
                placeholder="Viết lời chúc ngọt ngào của bạn dành cho đôi uyên ương..."
                value={formData.message}
                onChange={handleChange}
                rows="5"
                required
              ></textarea>
            </div>
            
            <button type="submit" className="submit-btn">
              <span className="btn-icon">
                <FaPaperPlane />
              </span>
              <span className="btn-text">Gửi lời chúc</span>
              <span className="btn-shine"></span>
            </button>
          </form>
          
          <div className="form-decoration bottom">
            <div className="decoration-line"></div>
            <div className="decoration-heart">♥</div>
          </div>
        </div>

        <div className="messages-header">
          <h3 className="messages-title">
            <FaQuoteLeft className="quote-icon" />
            Những lời chúc yêu thương
          </h3>
          <div className="messages-count">{messages.length} lời chúc</div>
        </div>

        <div className="carousel-container">
          {messages.length > 0 && (
            <>
              <button className="carousel-btn prev-btn" onClick={scrollPrev} aria-label="Trước">
                <FaChevronLeft />
              </button>
              <button className="carousel-btn next-btn" onClick={scrollNext} aria-label="Sau">
                <FaChevronRight />
              </button>
            </>
          )}
          
          <div className="messages-carousel" ref={carouselRef}>
            {messages.length > 0 ? (
              <>
                {/* Render messages 3 lần để tạo infinite loop */}
                {[...messages, ...messages, ...messages].map((msg, index) => (
                  <div key={`${msg.timestamp || 'msg'}-${index}`} className="message-card">
                    <div className="message-quote">
                      <FaQuoteLeft />
                    </div>
                    <div className="message-content">
                      <p className="message-text">{msg.message}</p>
                    </div>
                    <div className="message-footer">
                      <div className="message-author">
                        <FaHeart className="message-heart" />
                        <span className="message-name">{msg.name}</span>
                      </div>
                      {msg.date && (
                        <div className="message-date">{msg.date}</div>
                      )}
                    </div>
                  </div>
                ))}
              </>
            ) : (
              <div className="no-messages">
                <FaHeart className="empty-heart" />
                <p>Chưa có lời chúc nào. Hãy là người đầu tiên gửi lời chúc nhé! 💕</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Messages;

