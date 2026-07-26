import React, { useState, useEffect } from 'react';
import { X, Play, Plus, Check, User, ChevronDown, ChevronUp } from 'lucide-react';
import { getMovieDetails, getBackdropUrl, getImageUrl } from '../services/movieData';

function MovieModal({ movie, isOpen, onClose, watchlist, onToggleWatchlist }) {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  const [reviews, setReviews] = useState([]);
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewName, setNewReviewName] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [hoverStar, setHoverStar] = useState(0);

  const [selectedCast, setSelectedCast] = useState(null);
  const [showAllMoreLikeThis, setShowAllMoreLikeThis] = useState(false);

  const [animating, setAnimating] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const defaultStaticReviews = [
    {
      id: 'static-1',
      name: 'Aarav Sharma',
      rating: 5,
      text: 'Absolute masterpiece! The direction, visuals, and background score are top notch. Must watch on a big screen!',
      date: '12 May 2024'
    },
    {
      id: 'static-2',
      name: 'Pooja Verma',
      rating: 4,
      text: 'Great storytelling and amazing acting by the lead cast. Kept me hooked from start to finish. Highly recommended!',
      date: '18 May 2024'
    },
    {
      id: 'static-3',
      name: 'Rahul Malhotra',
      rating: 5,
      text: 'One of the best movies of the year! The climax scene was mind blowing. 10/10 experience!',
      date: '25 May 2024'
    }
  ];

  useEffect(() => {
    if (!movie || !isOpen) return;

    setLoading(true);
    setDetails(null);

    getMovieDetails(movie.id).then((data) => {
      setDetails(data);
      setLoading(false);
    });

    loadReviews(movie.id);
  }, [movie, isOpen]);

  useEffect(() => {
    if (isOpen) {
      setIsClosing(false);
      let raf = requestAnimationFrame(() => {
        setAnimating(true);
      });
      return () => cancelAnimationFrame(raf);
    } else {
      setAnimating(false);
      setIsClosing(false);
    }
  }, [isOpen]);

  function loadReviews(movieId) {
    try {
      let rawData = localStorage.getItem('myMovies_reviews');
      let allReviews = {};
      if (rawData) {
        allReviews = JSON.parse(rawData);
      }
      let movieReviews = allReviews[movieId];
      if (!movieReviews || movieReviews.length === 0) {
        movieReviews = defaultStaticReviews;
      }
      setReviews(movieReviews);
    } catch (err) {
      console.log('error loading reviews:', err);
      setReviews(defaultStaticReviews);
    }
  }

  function saveReview(movieId, reviewsList) {
    try {
      let rawData = localStorage.getItem('myMovies_reviews');
      let allReviews = {};
      if (rawData) {
        allReviews = JSON.parse(rawData);
      }
      allReviews[movieId] = reviewsList;
      localStorage.setItem('myMovies_reviews', JSON.stringify(allReviews));
    } catch (err) {
      console.log('error saving review:', err);
    }
  }

  function handleSubmitReview(e) {
    e.preventDefault();
    let text = newReviewText.trim();
    if (!text) return;

    let userName = newReviewName.trim();
    if (!userName) {
      userName = 'Anonymous User';
    }

    let reviewObj = {
      id: Date.now(),
      name: userName,
      rating: newRating,
      text: text,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      })
    };

    let updated = [reviewObj, ...reviews];
    setReviews(updated);
    saveReview(movie.id, updated);

    setNewReviewText('');
    setNewReviewName('');
    setNewRating(5);
  }

  function handleDeleteReview(reviewId) {
    let filtered = reviews.filter((r) => r.id !== reviewId);
    setReviews(filtered);
    saveReview(movie.id, filtered);
  }

  function handleClose() {
    setIsClosing(true);
    setAnimating(false);
    setTimeout(() => {
      setIsClosing(false);
      if (onClose) onClose();
    }, 1100);
  }

  function getAvgRating() {
    if (reviews.length === 0) return 0;
    let total = 0;
    for (let i = 0; i < reviews.length; i++) {
      total += reviews[i].rating;
    }
    return (total / reviews.length).toFixed(1);
  }

  function renderStars(starCount) {
    let stars = '';
    for (let i = 0; i < 5; i++) {
      if (i < starCount) {
        stars += '★';
      } else {
        stars += '☆';
      }
    }
    return stars;
  }

  if (!isOpen && !isClosing) return null;
  if (!movie) return null;

  let inWatchlist = false;
  if (watchlist) {
    inWatchlist = watchlist.some((m) => m.id === movie.id);
  }

  let backdropPath = movie.backdrop_path;
  if (details && details.backdrop_path) {
    backdropPath = details.backdrop_path;
  }
  let backdropImg = getBackdropUrl(backdropPath);

  let castList = [];
  if (details && details.credits && details.credits.cast) {
    castList = details.credits.cast;
  }

  let trailerVideo = null;
  if (details && details.videos && details.videos.results) {
    for (let i = 0; i < details.videos.results.length; i++) {
      let v = details.videos.results[i];
      if (v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser')) {
        trailerVideo = v;
        break;
      }
    }
  }

  let similarMovies = [];
  if (details && details.similar && details.similar.results) {
    similarMovies = details.similar.results;
  }

  let releaseDateStr = movie.release_date;
  if (details && details.release_date) {
    releaseDateStr = details.release_date;
  }
  let year = '';
  if (releaseDateStr) {
    year = releaseDateStr.split('-')[0];
  }

  let runtime = '';
  if (details && details.runtime) {
    let hours = Math.floor(details.runtime / 60);
    let mins = details.runtime % 60;
    runtime = hours + 'h ' + mins + 'm';
  }

  let movieTitleText = movie.title;
  if (details && details.title) {
    movieTitleText = details.title;
  }

  let movieOverviewText = movie.overview;
  if (details && details.overview) {
    movieOverviewText = details.overview;
  }

  let matchScore = 85;
  if (details && details.vote_average) {
    matchScore = Math.round(details.vote_average * 10);
  }

  let genresText = '';
  if (details && details.genres && details.genres.length > 0) {
    let namesList = [];
    for (let i = 0; i < details.genres.length; i++) {
      namesList.push(details.genres[i].name);
    }
    genresText = namesList.join(', ');
  }

  let modalClass = 'modal-backdrop-custom closing';
  if (animating && !isClosing) {
    modalClass = 'modal-backdrop-custom open';
  }

  let visibleSimilarMovies = [];
  if (showAllMoreLikeThis) {
    visibleSimilarMovies = similarMovies.slice(0, 15);
  } else {
    visibleSimilarMovies = similarMovies.slice(0, 6);
  }

  return (
    <div className={modalClass} onClick={handleClose}>
      <div
        className="modal-content-box"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close-btn" onClick={handleClose}>
          <X size={20} />
        </button>

        {loading ? (
          <div style={{ padding: '80px 40px', textAlign: 'center' }}>
            <div
              className="skeleton-box"
              style={{ width: '100%', height: '300px', marginBottom: '20px' }}
            ></div>
            <p style={{ color: '#888' }}>Loading movie details...</p>
          </div>
        ) : (
          <>
            <div
              className="modal-hero"
              style={{ backgroundImage: `url(${backdropImg})` }}
            >
              <div className="modal-hero-gradient"></div>
              <div className="modal-hero-info">
                {movie.title_logo ? (
                  <img className="modal-title-logo" src={movie.title_logo} alt={movie.title} />
                ) : (
                  <h2>{movieTitleText}</h2>
                )}
                <div className="modal-hero-btns">
                  {trailerVideo ? (
                    <a
                      href={`https://www.youtube.com/watch?v=${trailerVideo.key}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-play"
                      style={{ textDecoration: 'none' }}
                    >
                      <Play size={18} fill="#000" /> Play Trailer
                    </a>
                  ) : (
                    <button className="btn-play" disabled style={{ opacity: 0.5 }}>
                      <Play size={18} fill="#000" /> No Trailer
                    </button>
                  )}

                  <button
                    className="btn-info"
                    onClick={() => onToggleWatchlist && onToggleWatchlist(movie)}
                  >
                    {inWatchlist ? (
                      <><Check size={18} /> In My List</>
                    ) : (
                      <><Plus size={18} /> My List</>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="modal-body-content">
              <div className="modal-main-grid">
                {movie.poster_path && (
                  <div className="modal-poster-col">
                    <img
                      src={getImageUrl(movie.poster_path)}
                      alt={movie.title}
                      className="modal-poster-img"
                    />
                  </div>
                )}

                <div className="modal-info-col">
                  <div className="modal-meta-row">
                    <span className="green-text">
                      {matchScore}% Match
                    </span>
                    {year && <span>{year}</span>}
                    {runtime && <span>{runtime}</span>}
                    {genresText && (
                      <span style={{ color: '#aaa' }}>
                        {genresText}
                      </span>
                    )}
                  </div>

                  <p className="modal-overview">
                    {movieOverviewText}
                  </p>
                </div>
              </div>

              {castList.length > 0 && (
                <>
                  <h3 className="modal-cast-title">Cast</h3>
                  <div className="cast-scroll">
                    {castList.slice(0, 12).map((person) => (
                      <div
                        className="cast-person"
                        key={person.id}
                        onClick={() => setSelectedCast(person)}
                        title={`Click to view details of ${person.name}`}
                      >
                        <span className="cast-tooltip">About</span>

                        {person.profile_path ? (
                          <img
                            className="cast-photo"
                            src={getImageUrl(person.profile_path)}
                            alt={person.name}
                            loading="lazy"
                          />
                        ) : (
                          <div className="cast-photo" style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                          }}>
                            <User size={24} color="#666" />
                          </div>
                        )}
                        <p className="cast-name">{person.name}</p>
                        <p className="cast-char">{person.character}</p>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {similarMovies.length > 0 && (
                <div style={{ marginBottom: 36 }}>
                  <h3 className="modal-cast-title">More Like This</h3>
                  <div className="more-like-grid">
                    {visibleSimilarMovies.map((simMovie) => {
                      let isSimInWatchlist = false;
                      if (watchlist) {
                        isSimInWatchlist = watchlist.some((w) => w.id === simMovie.id);
                      }

                      let simImgPath = simMovie.backdrop_path;
                      if (!simImgPath) {
                        simImgPath = simMovie.poster_path;
                      }

                      let simYear = '';
                      if (simMovie.release_date) {
                        simYear = simMovie.release_date.split('-')[0];
                      }

                      let simVote = 8;
                      if (simMovie.vote_average) {
                        simVote = simMovie.vote_average;
                      }
                      let simMatchScore = Math.round(simVote * 10);

                      let simAddBtnClass = 'more-like-add-btn';
                      let simAddIcon = <Plus size={16} />;
                      let simAddTitle = 'Add to My List';
                      if (isSimInWatchlist) {
                        simAddBtnClass = 'more-like-add-btn active';
                        simAddIcon = <Check size={16} />;
                        simAddTitle = 'Remove from My List';
                      }

                      return (
                        <div
                          key={simMovie.id}
                          className="more-like-card"
                          onClick={() => {
                            setDetails(null);
                            setLoading(true);
                            setShowAllMoreLikeThis(false);
                            getMovieDetails(simMovie.id).then((data) => {
                              setDetails(data);
                              setLoading(false);
                            });
                            loadReviews(simMovie.id);
                          }}
                        >
                          <div className="more-like-img-wrapper">
                            <img
                              src={getImageUrl(simImgPath)}
                              alt={simMovie.title}
                              className="more-like-backdrop"
                              loading="lazy"
                            />

                            {simMovie.title_logo && (
                              <img
                                src={simMovie.title_logo}
                                alt={simMovie.title}
                                className="more-like-thumb-logo"
                              />
                            )}

                            <button
                              className={simAddBtnClass}
                              onClick={(e) => {
                                e.stopPropagation();
                                if (onToggleWatchlist) {
                                  onToggleWatchlist(simMovie);
                                }
                              }}
                              title={simAddTitle}
                            >
                              {simAddIcon}
                            </button>
                          </div>

                          <div className="more-like-info">
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                              <span className="match-score">{simMatchScore}% Match</span>
                              {simYear && (
                                <span style={{ fontSize: '0.7rem', color: '#aaa', border: '1px solid #555', padding: '0 4px' }}>
                                  {simYear}
                                </span>
                              )}
                            </div>

                            <p className="more-like-title">{simMovie.title}</p>
                            <p className="more-like-desc">{simMovie.overview}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {similarMovies.length > 6 && (
                    <div style={{ textAlign: 'center', marginTop: 20 }}>
                      <button
                        className="btn-more-like-toggle"
                        onClick={() => setShowAllMoreLikeThis(!showAllMoreLikeThis)}
                      >
                        {showAllMoreLikeThis ? (
                          <>Show Less <ChevronUp size={18} /></>
                        ) : (
                          <>Show More <ChevronDown size={18} /></>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              )}

              <h3 className="modal-reviews-title">
                Community Reviews
                {reviews.length > 0 && (
                  <span style={{ fontWeight: 400, fontSize: '0.85rem', color: '#888', marginLeft: 10 }}>
                    ({reviews.length} reviews • Avg: {getAvgRating()}/5)
                  </span>
                )}
              </h3>

              <form className="review-form" onSubmit={handleSubmitReview}>
                <input
                  type="text"
                  placeholder="Your name (optional)"
                  value={newReviewName}
                  onChange={(e) => setNewReviewName(e.target.value)}
                />

                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ color: '#aaa', fontSize: '0.85rem' }}>Rating:</span>
                  <div className="star-selector">
                    {[1, 2, 3, 4, 5].map((starVal) => {
                      let activeVal = hoverStar;
                      if (!activeVal) {
                        activeVal = newRating;
                      }
                      let starClass = 'star';
                      if (starVal <= activeVal) {
                        starClass = 'star filled';
                      }

                      return (
                        <button
                          key={starVal}
                          type="button"
                          className={starClass}
                          onMouseEnter={() => setHoverStar(starVal)}
                          onMouseLeave={() => setHoverStar(0)}
                          onClick={() => setNewRating(starVal)}
                        >
                          ★
                        </button>
                      );
                    })}
                  </div>
                  <span style={{ color: '#f5c518', fontWeight: 700 }}>{newRating}/5</span>
                </div>

                <textarea
                  rows="3"
                  placeholder="Write your review about this movie..."
                  value={newReviewText}
                  onChange={(e) => setNewReviewText(e.target.value)}
                  required
                ></textarea>

                <button type="submit" className="review-submit-btn">
                  Submit Review
                </button>
              </form>

              <div className="review-list">
                {reviews.length === 0 ? (
                  <p style={{ color: '#666', fontStyle: 'italic' }}>
                    No reviews yet. Be the first to review!
                  </p>
                ) : (
                  reviews.map((rev) => (
                    <div className="review-card" key={rev.id}>
                      <div className="review-header">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <div className="avatar-circle">
                            <User size={16} />
                          </div>
                          <div>
                            <div className="review-username">{rev.name}</div>
                            <div className="review-date">{rev.date}</div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span className="review-stars">{renderStars(rev.rating)}</span>
                          <button
                            className="review-delete-btn"
                            onClick={() => handleDeleteReview(rev.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                      <p className="review-text">{rev.text}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {selectedCast && (
        <div className="cast-modal-backdrop" onClick={() => setSelectedCast(null)}>
          <div className="cast-modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="cast-modal-close" onClick={() => setSelectedCast(null)}>
              <X size={18} />
            </button>
            <div className="cast-modal-content">
              {selectedCast.profile_path ? (
                <img
                  src={getImageUrl(selectedCast.profile_path)}
                  alt={selectedCast.name}
                  className="cast-modal-img"
                />
              ) : (
                <div className="cast-modal-img" style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#333'
                }}>
                  <User size={40} color="#888" />
                </div>
              )}
              <div className="cast-modal-info">
                <h3>{selectedCast.name}</h3>
                <p className="cast-modal-char">Role: <span>{selectedCast.character}</span></p>
                <p className="cast-modal-bio">
                  Starring as <strong>{selectedCast.character}</strong> in <em>{movieTitleText}</em>. Recognized for outstanding performance and fan-favorite character portrayals.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MovieModal;
