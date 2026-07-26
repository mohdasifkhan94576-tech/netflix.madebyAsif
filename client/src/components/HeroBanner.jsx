import React, { useState, useEffect } from 'react';
import { Play, Info } from 'lucide-react';
import { getBackdropUrl } from '../services/movieData';

function HeroBanner({ movies, onClickInfo }) {
  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    if (!movies || movies.length === 0) return;
    let interval = setInterval(() => {
      setCurrentIdx((prev) => {
        let maxCount = Math.min(movies.length, 5);
        return (prev + 1) % maxCount;
      });
    }, 8000);
    return () => clearInterval(interval);
  }, [movies]);

  if (!movies || movies.length === 0) {
    return (
      <div className="hero-section" style={{ background: '#111' }}>
        <div className="hero-gradient"></div>
        <div className="hero-content">
          <h1 className="hero-title">Loading...</h1>
        </div>
      </div>
    );
  }

  let movie = movies[currentIdx];
  if (!movie) {
    movie = movies[0];
  }

  let bgImage = getBackdropUrl(movie.backdrop_path);

  let movieTitleStr = movie.title;
  if (!movieTitleStr) {
    movieTitleStr = movie.name;
  }

  function handlePlayClick() {
    if (onClickInfo) {
      onClickInfo(movie);
    }
  }

  function handleInfoClick() {
    if (onClickInfo) {
      onClickInfo(movie);
    }
  }

  return (
    <div
      className="hero-section"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="hero-gradient"></div>
      <div className="hero-content">
        {movie.title_logo ? (
          <img className="hero-title-logo" src={movie.title_logo} alt={movieTitleStr} />
        ) : (
          <h1 className="hero-title">{movieTitleStr}</h1>
        )}
        <p className="hero-overview">{movie.overview}</p>
        <div className="hero-btns">
          <button className="btn-play" onClick={handlePlayClick}>
            <Play size={20} fill="#000" /> Play
          </button>
          <button className="btn-info" onClick={handleInfoClick}>
            <Info size={20} /> More Info
          </button>
        </div>
      </div>
    </div>
  );
}

export default HeroBanner;
