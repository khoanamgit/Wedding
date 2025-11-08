import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import LoveStory from './components/LoveStory';
import Gallery from './components/Gallery';
import Messages from './components/Messages';
import Location from './components/Location';
import Footer from './components/Footer';
import RosePetals from './components/RosePetals';
import FloatingHearts from './components/FloatingHearts';
import Sparkles from './components/Sparkles';
import LightRays from './components/LightRays';
import MouseFollowEffect from './components/MouseFollowEffect';
import MusicPlayer from './components/MusicPlayer';
import ScrollToTop from './components/ScrollToTop';
import './App.css';

function App() {
  // Thông tin cặp đôi - BẠN CÓ THỂ CHỈNH SỬA Ở ĐÂY
  const weddingData = {
    coupleNames: 'Văn Kiên & Thùy Linh',
    weddingDate: '2025-12-31T11:00:00', // Định dạng: YYYY-MM-DDTHH:mm:ss
    
    // Thông tin gia đình
    groomFamily: {
      fatherName: 'Ông Nguyễn Văn A',
      motherName: 'Bà Nguyễn Thị B',
      groomFullName: 'Con trai: Nguyễn Văn Kiên'
    },
      
    brideFamily: {
      fatherName: 'Ông Trần Văn C',
      motherName: 'Bà Trần Thị D',
      brideFullName: 'Con gái: Trần Thị Thùy Linh'
    },
    
    // Danh sách khách mời theo số điện thoại
    guestList: {
      '0333156124': 'Khoa Nam',
      '0912345678': 'Nguyễn Văn A',
      '0987654321': 'Trần Thị B',
      '0123456789': 'Lê Văn C',
      // Thêm số điện thoại và tên khách mời khác ở đây
    },
    
    story: 'Chúng mình gặp nhau và yêu nhau trong một dịp tình cờ. Sau những năm tháng cùng nhau trải qua biết bao kỷ niệm, hôm nay chúng mình quyết định về chung một nhà. Hành trình tình yêu của chúng mình bắt đầu từ những ngày tháng tươi đẹp và sẽ còn tiếp tục mãi về sau.',
    
    timeline: [
      {
        date: '14.6.2019',
        description: 'Ngày tụi mình gọi nhau là bồ',
        image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600'
      },
      {
        date: '14.6.2025',
        description: 'Là một ngày đẹp trời - Ngày Kiên cầu hôn Linh và đương nhiên Linh đồng ý',
        image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600'
      },
      {
        date: '07.9.2025',
        description: 'Lễ đính hôn của tụi mình đã diễn ra',
        image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600'
      },
      {
        date: '07.12.2025',
        description: 'Kiên rước Linh về dinh',
        image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600'
      },
      {
        date: '26.12.2025',
        description: 'Tiệc cưới của tụi mình đã diễn ra',
        image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600'
      }
    ],
    
    photos: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=800',
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800',
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800',
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=800',
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=800',
      'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800',
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800',
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800',
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=800',
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=800',
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=800',
    ],
    
    messages: [
      {
        name: 'Bạn A',
        message: 'Chúc hai bạn trăm năm hạnh phúc, sớm có tin vui!'
      },
      {
        name: 'Bạn B',
        message: 'Hạnh phúc là sẻ chia, cùng nắm tay đi hết đoạn đường dù chông gai nhé'
      },
      {
        name: 'Bạn C',
        message: 'Chúc mừng đôi bạn vui chung thủy, hạnh phúc tràn trề rạng vẻ vang'
      }
    ],
    
    venue: {
      name: 'Trung tâm Hội nghị tiệc cưới Golden Lotus',
      hall: 'Golden Lotus',
      hallName: 'MIMOSA',
      address: '105B Nguyễn Bỉnh Khiêm, Quận 1, Thành phố Hồ Chí Minh'
    },
    
    time: '11.00 - Thứ bảy, 26.12.2025',
    
    bankInfo: [
      {
        role: 'Chú Rể',
        name: 'Nguyễn Văn Kiên',
        accountNumber: '0881000465930',
        bank: 'Ngân hàng Vietcombank',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop'
      },
      {
        role: 'Cô Dâu',
        name: 'Trần Thị Thùy Linh',
        accountNumber: '0881000465932',
        bank: 'Ngân hàng Vietcombank',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop'
      }
    ]
  };

  return (
    <div className="App">
      {/* Background Effects */}
      {/* <LightRays /> */}
      <RosePetals />
      <FloatingHearts />
      {/* <Sparkles /> */}
      {/* <MouseFollowEffect /> */}
      
      {/* Scroll to Top Button */}
      <ScrollToTop />
      
      {/* Music Player with Playlist */}
      <MusicPlayer 
        playlist={[
          {
            src: "/music/ngay-hanh-phuc.mp3",
            name: "Ngày Hạnh Phúc",
            artist: "Đan Trường & Cẩm Ly"
          },
          {
            src: "/music/Perfect.mp3",
            name: "Perfect",
            artist: "Ed Sheeran"
          },
          {
            src: "/music/I-lay-my-love-on-you.mp3",
            name: "I Lay My Love On You",
            artist: "Westlife"
          },
          {
            src: "/music/Beautiful-In-White.mp3",
            name: "Beautiful In White",
            artist: "Shane Filan"
          },
          {
            src: "/music/Yes-I-Do.mp3",
            name: "Yes I Do",
            artist: "Đức Phúc & Maroon 5"
          },
          {
            src: "/music/Ta-La-Cua-Nhau.mp3",
            name: "Ta Là Của Nhau",
            artist: "Đông Nhi & Ông Cao Thắng"
          },
          {
            src: "/music/Cuoi-Thoi.mp3",
            name: "Cưới Thôi",
            artist: "Masew"
          },
          {
            src: "/music/Ngay-Chung-Doi.mp3",
            name: "Ngày Chung Đôi",
            artist: "Văn Mai Hương"
          }
        ]}
      />
      
      {/* Main Content */}
      <Header coupleNames={weddingData.coupleNames} />
      <Hero 
        weddingDate={weddingData.weddingDate} 
        venue={weddingData.venue.name}
        coupleNames={weddingData.coupleNames}
        weddingData={weddingData}
      />
      <LoveStory 
        story={weddingData.story} 
        timeline={weddingData.timeline}
      />
      <Gallery photos={weddingData.photos} />
      <Messages messages={weddingData.messages} />
      <Location 
        venue={weddingData.venue}
        time={weddingData.time}
        bankInfo={weddingData.bankInfo}
      />
      <Footer coupleNames={weddingData.coupleNames} />
    </div>
  );
}

export default App;
