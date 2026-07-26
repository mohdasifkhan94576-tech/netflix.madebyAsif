import React, { useState } from 'react';
import { Play, Plus, Check, ChevronDown, ThumbsUp, ThumbsDown } from 'lucide-react';
import { getImageUrl } from '../services/movieData';

function MovieCard({ movie, isFirst, isLast, onOpenModal, isInWatchlist, onToggleWatchlist }) {
  const [reaction, setReaction] = useState(null);
  const [showReactionMenu, setShowReactionMenu] = useState(false);

  if (!movie) {
    return null;
  }

  let originClass = 'origin-center';
  if (isFirst) {
    originClass = 'origin-left';
  } else if (isLast) {
    originClass = 'origin-right';
  }

  let imagePath = movie.poster_path;
  if (!imagePath) {
    imagePath = movie.backdrop_path;
  }
  let cardImg = getImageUrl(imagePath);

  let rating = '85';
  if (movie.vote_average) {
    rating = Math.round(movie.vote_average * 10);
  }

  let year = '2024';
  if (movie.release_date) {
    year = movie.release_date.split('-')[0];
  }

  function handleWatchlistClick(e) {
    e.stopPropagation();
    if (onToggleWatchlist) {
      onToggleWatchlist(movie);
    }
  }

  function handleInfoClick(e) {
    e.stopPropagation();
    if (onOpenModal) {
      onOpenModal(movie);
    }
  }

  function handleCardClick() {
    if (onOpenModal) {
      onOpenModal(movie);
    }
  }

  let watchlistBtnClass = 'n-btn n-btn-circle';
  let watchlistIcon = <Plus size={18} />;
  let watchlistTitle = 'Add to My List';

  if (isInWatchlist) {
    watchlistBtnClass = 'n-btn n-btn-circle active';
    watchlistIcon = <Check size={18} />;
    watchlistTitle = 'Remove from My List';
  }

  let reactionBtnClass = 'n-btn n-btn-circle';
  let reactionBtnTitle = 'Rate this';
  let reactionIcon = <ThumbsUp size={16} />;

  if (reaction === 'dislike') {
    reactionBtnClass = 'n-btn n-btn-circle active-dislike';
    reactionBtnTitle = 'Not for me';
    reactionIcon = <ThumbsDown size={16} />;
  } else if (reaction === 'like') {
    reactionBtnClass = 'n-btn n-btn-circle active-like';
    reactionBtnTitle = 'I like this';
    reactionIcon = <ThumbsUp size={16} />;
  } else if (reaction === 'love') {
    reactionBtnClass = 'n-btn n-btn-circle active-love';
    reactionBtnTitle = 'Love this!';
    reactionIcon = (
      <div style={{ display: 'flex', alignItems: 'center', marginLeft: -2 }}>
        <ThumbsUp size={13} style={{ marginRight: -4 }} />
        <ThumbsUp size={13} />
      </div>
    );
  }

  let dislikeClass = 'reaction-btn';
  if (reaction === 'dislike') {
    dislikeClass = 'reaction-btn active-dislike';
  }

  let likeClass = 'reaction-btn';
  if (reaction === 'like') {
    likeClass = 'reaction-btn active-like';
  }

  let loveClass = 'reaction-btn';
  if (reaction === 'love') {
    loveClass = 'reaction-btn active-love';
  }

  let genreText = 'Action • Sci-Fi • Drama';
  if (movie.genres && movie.genres.length > 0) {
    let names = [];
    for (let i = 0; i < movie.genres.length; i++) {
      names.push(movie.genres[i].name);
    }
    genreText = names.join(' • ');
  }

  return (
    <div className={`netflix-card-wrapper ${originClass}`} onClick={handleCardClick}>
      <div className={`netflix-card ${originClass}`}>
        <div className="netflix-card-media">
          <img
            src={cardImg}
            alt={movie.title}
            className="netflix-card-img"
            loading="lazy"
          />
        </div>

        <div className="netflix-card-info">
          <div className="card-action-bar">
            <div className="action-left">
              <button className="n-btn n-btn-play" title="Play">
                <Play size={18} fill="#000" color="#000" />
              </button>

              <button
                className={watchlistBtnClass}
                onClick={handleWatchlistClick}
                title={watchlistTitle}
              >
                {watchlistIcon}
              </button>

              <div
                className="like-btn-container"
                onMouseEnter={() => setShowReactionMenu(true)}
                onMouseLeave={() => setShowReactionMenu(false)}
              >
                {showReactionMenu && (
                  <div className="reaction-popover" onClick={(e) => e.stopPropagation()}>
                    <button
                      className={dislikeClass}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (reaction === 'dislike') {
                          setReaction(null);
                        } else {
                          setReaction('dislike');
                        }
                        setShowReactionMenu(false);
                      }}
                      title="Not for me"
                    >
                      <ThumbsDown size={18} />
                    </button>

                    <button
                      className={likeClass}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (reaction === 'like') {
                          setReaction(null);
                        } else {
                          setReaction('like');
                        }
                        setShowReactionMenu(false);
                      }}
                      title="I like this"
                    >
                      <ThumbsUp size={18} />
                    </button>

                    <button
                      className={loveClass}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (reaction === 'love') {
                          setReaction(null);
                        } else {
                          setReaction('love');
                        }
                        setShowReactionMenu(false);
                      }}
                      title="Love this!"
                    >
                      <div style={{ display: 'flex', alignItems: 'center', marginLeft: -3 }}>
                        <ThumbsUp size={15} style={{ marginRight: -5 }} />
                        <ThumbsUp size={15} />
                      </div>
                    </button>
                  </div>
                )}

                <button
                  className={reactionBtnClass}
                  title={reactionBtnTitle}
                >
                  {reactionIcon}
                </button>
              </div>
            </div>

            <button
              className="n-btn n-btn-circle n-btn-more"
              onClick={handleInfoClick}
              title="More Info"
            >
              <ChevronDown size={18} />
            </button>
          </div>

          <div className="card-meta-line">
            <span className="n-match">{rating}% Match</span>
            <span className="n-badge">13+</span>
            <span className="n-year">{year}</span>
          </div>

          <div className="card-genre-tags">
            {genreText}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
