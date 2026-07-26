import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './MovieCard';

function MovieRow({ title, movies, onOpenModal, watchlist, onToggleWatchlist }) {
  const [translateX, setTranslateX] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const trackRef = useRef(null);
  const containerRef = useRef(null);

  const cardWidth = 244;
  const scrollAmount = cardWidth * 3;

  useEffect(() => {
    function checkMobile() {
      setIsMobile(window.innerWidth <= 768);
    }
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  function handleLeft() {
    setTranslateX((prev) => {
      let next = prev + scrollAmount;
      if (next > 0) next = 0;
      return next;
    });
  }

  function handleRight() {
    if (!trackRef.current || !containerRef.current) return;
    let trackWidth = trackRef.current.scrollWidth;
    let containerWidth = containerRef.current.offsetWidth;
    let maxTranslate = -(trackWidth - containerWidth);

    setTranslateX((prev) => {
      let next = prev - scrollAmount;
      if (next < maxTranslate) next = maxTranslate;
      return next;
    });
  }

  function checkWatchlist(movieId) {
    if (!watchlist) return false;
    return watchlist.some((item) => item.id === movieId);
  }

  if (!movies || movies.length === 0) return null;

  let trackStyle = {};
  if (!isMobile) {
    trackStyle = { transform: `translateX(${translateX}px)` };
  }

  return (
    <div className="movie-row-section">
      <h3 className="row-title">{title}</h3>

      <div className="row-container" ref={containerRef}>
        <button className="scroll-arrow left" onClick={handleLeft}>
          <ChevronLeft size={28} />
        </button>

        <div
          className="row-track"
          ref={trackRef}
          style={trackStyle}
        >
          {movies.map((movie, index) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isFirst={index === 0}
              isLast={index === movies.length - 1}
              onOpenModal={onOpenModal}
              isInWatchlist={checkWatchlist(movie.id)}
              onToggleWatchlist={onToggleWatchlist}
            />
          ))}
        </div>

        <button className="scroll-arrow right" onClick={handleRight}>
          <ChevronRight size={28} />
        </button>
      </div>
    </div>
  );
}

export default MovieRow;
