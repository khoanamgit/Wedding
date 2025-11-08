import React, { useEffect, useRef, useState } from 'react';
import { FaTimes, FaMapMarkerAlt, FaClock, FaHeart, FaPhone, FaUser } from 'react-icons/fa';
import './InvitationPopup.css';

const InvitationPopup = ({ isOpen, onClose, weddingData }) => {
  const popupRef = useRef(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [guestName, setGuestName] = useState('');
  const [showGuestForm, setShowGuestForm] = useState(true);
  const [hasCheckedPhone, setHasCheckedPhone] = useState(false);
  const [isRendered, setIsRendered] = useState(false);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      // Trigger render immediately
      setIsRendered(true);
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
      // Delay unmount to allow exit animation
      const timer = setTimeout(() => setIsRendered(false), 300);
      return () => clearTimeout(timer);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  // Reset form khi popup mở lần đầu
  useEffect(() => {
    if (isOpen && !hasCheckedPhone) {
      setShowGuestForm(true);
      setPhoneNumber('');
      setGuestName('');
    }
  }, [isOpen]);

  if (!isOpen && !isRendered) return null;

  const { coupleNames, weddingDate, venue, time, groomFamily, brideFamily, guestList } = weddingData;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const days = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    const day = days[date.getDay()];
    const dateNum = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    return { dayOfWeek: day, day: dateNum, month, year };
  };

  const { dayOfWeek, day, month, year } = formatDate(weddingDate);

  // Tên tượng trưng
  const groomName = 'Văn Kiên';
  const brideName = 'Thùy Linh';

  // Helper function: Lấy chữ cái đầu của TÊN (từ cuối cùng) - theo cách đặt tên Việt Nam
  const getFirstNameInitial = (fullName) => {
    const nameParts = fullName.trim().split(' ');
    const firstName = nameParts[nameParts.length - 1]; // Lấy từ cuối cùng
    return firstName.charAt(0).toUpperCase();
  };

  // Xử lý kiểm tra số điện thoại
  const handlePhoneCheck = (e) => {
    e.preventDefault();
    
    // Loại bỏ khoảng trắng, dấu gạch ngang, dấu chấm nhưng GIỮ NGUYÊN số 0 ở đầu
    let cleanPhone = phoneNumber.trim().replace(/[\s\-\.()]/g, '');
    
    // Đảm bảo chỉ chứa số
    cleanPhone = cleanPhone.replace(/[^0-9]/g, '');
    
    if (!cleanPhone) {
      alert('Vui lòng nhập số điện thoại');
      return;
    }
    
    if (cleanPhone.length < 10 || cleanPhone.length > 11) {
      alert('Số điện thoại phải có 10-11 số');
      return;
    }
    
    // Kiểm tra trong danh sách khách mời
    const foundGuest = guestList[cleanPhone];
    
    if (foundGuest) {
      setGuestName(foundGuest);
      setHasCheckedPhone(true);
      setShowGuestForm(false);
    } else {
      // Thử tìm với hoặc không có số 0 ở đầu
      const alternativePhone = cleanPhone.startsWith('0') 
        ? cleanPhone.substring(1) 
        : '0' + cleanPhone;
      
      const alternativeGuest = guestList[alternativePhone];
      
      if (alternativeGuest) {
        setGuestName(alternativeGuest);
        setHasCheckedPhone(true);
        setShowGuestForm(false);
      } else {
        // Không tìm thấy, vẫn cho xem thiệp với tên "Quý khách"
        setGuestName('Quý khách');
        setHasCheckedPhone(true);
        setShowGuestForm(false);
      }
    }
  };

  // Hiển thị form nhập số điện thoại
  if (showGuestForm) {
    return (
      <div className={`invitation-overlay ${!isOpen ? 'fade-out' : ''}`} onClick={onClose}>
        <div className={`guest-check-popup ${!isOpen ? 'slide-down' : ''}`} onClick={(e) => e.stopPropagation()}>
          <button className="close-invitation" onClick={onClose}>
            <FaTimes />
          </button>
          
          <div className="guest-check-content">
            <div className="guest-check-icon">
              <FaUser />
            </div>
            
            <h2 className="guest-check-title">Chào bạn! Rất vui được gặp 💕</h2>
            <p className="guest-check-subtitle">
              Nhập số điện thoại để nhận thiệp mời dành riêng cho bạn nhé
            </p>
            
            <form onSubmit={handlePhoneCheck} className="guest-check-form">
              <div className="phone-input-group">
                <FaPhone className="phone-icon" />
                <input
                  type="tel"
                  placeholder="VD: 0333156124"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="phone-input"
                  autoFocus
                  maxLength="11"
                />
              </div>
              
              <button type="submit" className="check-phone-btn">
                Nhận thiệp mời ngay
                <span className="btn-arrow">→</span>
              </button>
              
              <p className="phone-hint">
                💌 Nhập số điện thoại mà bạn đã đăng ký với chúng tôi nha
              </p>
            </form>
          </div>
        </div>
      </div>
    );
  }

      // Hiển thị thiệp mời sau khi đã nhập số điện thoại
      return (
        <div className={`invitation-overlay ${!isOpen ? 'fade-out' : ''}`} onClick={onClose}>
          <div className={`invitation-popup ${!isOpen ? 'slide-down' : ''}`} ref={popupRef} onClick={(e) => e.stopPropagation()}>
        <button className="close-invitation" onClick={onClose}>
          <FaTimes />
        </button>

         <div className="invitation-content">
           {/* Left Side - Single Scroll Content */}
           <div className="invitation-left">
             <div className="invitation-scroll-content">
               {/* Welcome Section */}
               <div className="invitation-ornament top-ornament">❦</div>
               
               <div className="invitation-header">
                 <p className="wedding-announcement">Trân trọng kính mời</p>
                 <div className="guest-name-display">
                   <FaHeart className="guest-heart-icon" />
                   <span className="guest-display-name">{guestName}</span>
                   <FaHeart className="guest-heart-icon" />
                 </div>
                 <p className="invitation-subtitle">đến dự buổi tiệc chung vui cùng gia đình chúng tôi</p>
                 <div className="divider-line"></div>
               </div>
               
               {/* Chibi Couple */}
               <div className="chibi-couple">
                 <div className="chibi-avatar groom-chibi">
                   <img 
                     src="https://i.imgur.com/placeholder-groom.png" 
                     alt="Chú rể chibi"
                     onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                   />
                   <div className="chibi-placeholder" style={{ display: 'none' }}>
                     <span className="chibi-icon">🤵</span>
                     <span className="chibi-name">{groomName}</span>
                   </div>
                 </div>
                 <div className="chibi-heart">♥</div>
                 <div className="chibi-avatar bride-chibi">
                   <img 
                     src="https://i.imgur.com/placeholder-bride.png" 
                     alt="Cô dâu chibi"
                     onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex'; }}
                   />
                   <div className="chibi-placeholder" style={{ display: 'none' }}>
                     <span className="chibi-icon">👰</span>
                     <span className="chibi-name">{brideName}</span>
                   </div>
                 </div>
               </div>

               {/* Family Info */}
               <div className="family-info-section">
                 <div className="family-side">
                   <p className="family-label">Nhà Trai</p>
                   <p className="family-member">{groomFamily.fatherName}</p>
                   <p className="family-member">{groomFamily.motherName}</p>
                   <p className="family-child">{groomFamily.groomFullName}</p>
                 </div>
                 
                 <div className="family-divider-heart">♥</div>
                 
                 <div className="family-side">
                   <p className="family-label">Nhà Gái</p>
                   <p className="family-member">{brideFamily.fatherName}</p>
                   <p className="family-member">{brideFamily.motherName}</p>
                   <p className="family-child">{brideFamily.brideFullName}</p>
                 </div>
               </div>
               
               {/* Section Divider */}
               <div className="section-divider">
                 <span className="divider-star">✦</span>
                 <span className="divider-ornament">❦</span>
                 <span className="divider-star">✦</span>
               </div>
               
               {/* Ceremony Info */}
               <div className="ceremony-info">
                 <h2 className="ceremony-title">Lễ Thành Hôn</h2>
                 
                 {/* Chibi Couple Ring */}
                 <div className="chibi-couple-small">
                   <div className="chibi-small groom">
                     <img 
                       src="https://i.imgur.com/placeholder-groom.png" 
                       alt="Chú rể"
                       onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }}
                     />
                     <span className="chibi-emoji" style={{ display: 'none' }}>🤵</span>
                   </div>
                   <div className="chibi-rings">💍</div>
                   <div className="chibi-small bride">
                     <img 
                       src="https://i.imgur.com/placeholder-bride.png" 
                       alt="Cô dâu"
                       onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }}
                     />
                     <span className="chibi-emoji" style={{ display: 'none' }}>👰</span>
                   </div>
                 </div>
                 
                 <div className="couple-names-section">
                   <h3 className="groom-name">{groomName}</h3>
                   <div className="hearts-divider">
                     <span className="heart">♥</span>
                     <span className="and">&</span>
                     <span className="heart">♥</span>
                   </div>
                   <h3 className="bride-name">{brideName}</h3>
                 </div>

                 <div className="event-details">
                   <div className="detail-item">
                     <div className="detail-icon">📅</div>
                     <div className="detail-text">
                       <p className="detail-label">Ngày</p>
                       <p className="detail-value">{dayOfWeek}, {day} tháng {month} năm {year}</p>
                     </div>
                   </div>
                   
                   <div className="detail-item">
                     <div className="detail-icon">🕐</div>
                     <div className="detail-text">
                       <p className="detail-label">Thời gian</p>
                       <p className="detail-value">{time}</p>
                     </div>
                   </div>
                   
                   <div className="detail-item">
                     <div className="detail-icon">📍</div>
                     <div className="detail-text">
                       <p className="detail-label">Địa điểm</p>
                       <p className="detail-value">{weddingData.venue.name}</p>
                       <p className="detail-address">{weddingData.venue.address}</p>
                     </div>
                   </div>
                 </div>
               </div>
               
               {/* Section Divider */}
               <div className="section-divider">
                 <span className="divider-star">✦</span>
                 <span className="divider-ornament">❦</span>
                 <span className="divider-star">✦</span>
             </div>
             
               {/* Thank You Section */}
               <div className="thank-you-section">
                 {/* Chibi Couple Bow */}
                 <div className="chibi-couple-bow">
                   <div className="chibi-small groom-bow">
                     <img 
                       src="https://i.imgur.com/placeholder-groom.png" 
                       alt="Chú rể"
                       onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }}
                     />
                     <span className="chibi-emoji" style={{ display: 'none' }}>🤵</span>
                   </div>
                   <div className="thank-icon">💝</div>
                   <div className="chibi-small bride-bow">
                     <img 
                       src="https://i.imgur.com/placeholder-bride.png" 
                       alt="Cô dâu"
                       onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }}
                     />
                     <span className="chibi-emoji" style={{ display: 'none' }}>👰</span>
                   </div>
                 </div>
                 
                 <h2 className="thank-title">Cảm Ơn Bạn</h2>
                 
                 <div className="invitation-message">
                   <p>Sự hiện diện của Quý khách</p>
                   <p>là niềm vinh hạnh và niềm vui của gia đình chúng tôi</p>
                 </div>
                 
                 <div className="message-decoration">
                   <div className="decoration-hearts">
                     <span>♥</span>
                     <span>♥</span>
                     <span>♥</span>
                   </div>
                   <p className="closing-text">Rất hân hạnh được đón tiếp!</p>
                   <p className="closing-subtext">Trân trọng kính mời</p>
                 </div>
               </div>
               
               <div className="invitation-ornament bottom-ornament">❦</div>
             </div>
           </div>

          {/* Right Side - Image */}
          <div className="invitation-right">
            <div className="invitation-image-section">
              <div className="image-overlay"></div>
              <div className="image-content">
                <div className="elegant-frame">
                  <div className="frame-corner tl"></div>
                  <div className="frame-corner tr"></div>
                  <div className="frame-corner bl"></div>
                  <div className="frame-corner br"></div>
                  
                  <div className="couple-initials">
                    <span className="initial">{getFirstNameInitial(groomName)}</span>
                    <span className="initial-divider">♥</span>
                    <span className="initial">{getFirstNameInitial(brideName)}</span>
                  </div>
                  
                  <div className="save-date-text">
                    <p className="save-text">Save the Date</p>
                    <p className="date-large">{day}.{month}.{year}</p>
                    <div className="decorative-line">
                      <span></span>
                      <span className="line-heart">♥</span>
                      <span></span>
                    </div>
                  </div>
                </div>
                
                <div className="quote-section">
                  <p className="quote-text">"Tình yêu không chỉ là nhìn nhau</p>
                  <p className="quote-text">mà là cùng nhau nhìn về một hướng"</p>
                  <p className="quote-author">— Antoine de Saint-Exupéry</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvitationPopup;
