import React, { useState, useRef, useEffect } from 'react';
import { FaMusic, FaVolumeUp, FaVolumeMute } from 'react-icons/fa';
import './MusicPlayer.css';

const MusicPlayer = ({ playlist = [], audioSrc, songName }) => {
  // Support legacy single song or new playlist
  const songs = playlist.length > 0 ? playlist : [{ src: audioSrc, name: songName || "Nhạc nền" }];
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true); // Trạng thái ẩn/hiện player
  const audioRef = useRef(null);
  const hasAttemptedAutoPlay = useRef(false);
  const hasPlayedFromScroll = useRef(false); // Track xem đã play từ scroll chưa

  const currentSong = songs[currentIndex];

  // Auto-play khi component mount hoặc đổi bài
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Set volume
    audio.volume = 0.7;

    const handleCanPlay = () => {
      if (!hasAttemptedAutoPlay.current) {
        hasAttemptedAutoPlay.current = true;
        console.log('🎵 Audio sẵn sàng, thử phát...');
        
        const playPromise = audio.play();
        
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              setIsPlaying(true);
              console.log('✅ Nhạc đã tự động phát:', currentSong.name);
            })
            .catch((error) => {
              console.log('⚠️ Auto-play bị chặn:', error.message);
              setIsPlaying(false);
            });
        }
      }
    };

    const handlePlay = () => {
      setIsPlaying(true);
      console.log('▶️ Đang phát:', currentSong.name);
    };

    const handlePause = () => {
      setIsPlaying(false);
      console.log('⏸️ Nhạc đã dừng');
    };

    const handleEnded = () => {
      console.log('🎵 Bài hát kết thúc, chuyển sang bài tiếp theo...');
      handleNext();
    };

    // Lắng nghe các sự kiện
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);

    // Cleanup
    return () => {
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentIndex]); // Re-run when song changes

  // Lưu trạng thái vào localStorage
  useEffect(() => {
    if (isPlaying) {
      localStorage.setItem('musicPlayerState', 'playing');
    } else {
      localStorage.setItem('musicPlayerState', 'paused');
    }
  }, [isPlaying]);

  // Auto-play khi user scroll (bypass autoplay policy)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || hasPlayedFromScroll.current) return;

    const handleScroll = () => {
      // Nếu chưa đang phát và chưa từng play từ scroll
      if (!isPlaying && !hasPlayedFromScroll.current) {
        console.log('🎵 User scroll detected! Attempting to play music...');
        hasPlayedFromScroll.current = true;

        const playPromise = audio.play();
        
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              setIsPlaying(true);
              console.log('✅ Nhạc tự động phát sau khi scroll!');
            })
            .catch((error) => {
              console.log('⚠️ Không thể phát nhạc từ scroll:', error.message);
              hasPlayedFromScroll.current = false; // Reset để thử lại
            });
        }

        // Remove listener sau khi đã thử play
        window.removeEventListener('scroll', handleScroll);
      }
    };

    // Add scroll listener
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isPlaying]); // Dependency: isPlaying để track trạng thái

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play()
          .then(() => {
            setIsPlaying(true);
          })
          .catch((error) => {
            console.error('❌ Lỗi phát nhạc:', error);
          });
      }
    }
  };

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % songs.length;
    setCurrentIndex(nextIndex);
    hasAttemptedAutoPlay.current = false; // Reset để bài mới tự phát
  };

  const handlePrevious = () => {
    const prevIndex = currentIndex === 0 ? songs.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
    hasAttemptedAutoPlay.current = false; // Reset để bài mới tự phát
  };

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <>
      <audio 
        ref={audioRef} 
        src={currentSong.src}
        key={currentSong.src}
        autoPlay
        preload="auto"
        playsInline
      />
      
      <div className={`music-player ${isExpanded ? 'expanded' : 'collapsed'}`}>
        {/* Toggle Button - Luôn hiển thị */}
        <button 
          className="player-toggle-btn"
          onClick={toggleExpanded}
          aria-label={isExpanded ? 'Ẩn nhạc' : 'Hiện nhạc'}
          title={isExpanded ? 'Ẩn nhạc' : 'Hiện nhạc'}
        >
          {isExpanded ? (
            <span className="close-icon">✕</span>
          ) : (
            <FaMusic className={isPlaying ? 'music-icon-small rotating' : 'music-icon-small'} />
          )}
        </button>
        
        {/* Player Controls - Hiện khi expanded */}
        {isExpanded && (
          <>
            <div className="player-controls">
              <button 
                className="control-btn prev-btn"
                onClick={handlePrevious}
                aria-label="Bài trước"
                title="Bài trước"
              >
                ⏮
              </button>
              
              <button 
                className={`music-toggle ${isPlaying ? 'playing' : ''}`}
                onClick={togglePlay}
                aria-label={isPlaying ? 'Tạm dừng' : 'Phát nhạc'}
              >
                <div className="music-icon-container">
                  {isPlaying ? (
                    <>
                      <FaVolumeUp className="music-icon" />
                      <div className="sound-waves">
                        <span className="wave wave-1"></span>
                        <span className="wave wave-2"></span>
                        <span className="wave wave-3"></span>
                      </div>
                    </>
                  ) : (
                    <FaVolumeMute className="music-icon" />
                  )}
                </div>
              </button>
              
              <button 
                className="control-btn next-btn"
                onClick={handleNext}
                aria-label="Bài tiếp"
                title="Bài tiếp"
              >
                ⏭
              </button>
            </div>
            
            {isPlaying && (
              <div className="now-playing">
                <FaMusic className="note-icon rotating" />
                <div className="song-info">
                  <span className="song-name">{currentSong.name}</span>
                  {currentSong.artist && <span className="artist-name">{currentSong.artist}</span>}
                </div>
                <span className="track-number">{currentIndex + 1}/{songs.length}</span>
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
};

export default MusicPlayer;

