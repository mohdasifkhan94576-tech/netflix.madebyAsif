import React from 'react';
import { Bookmark } from 'lucide-react';
import MovieCard from '../components/MovieCard';

function Watchlist({ watchlist, onRemoveFromWatchlist, onOpenModal }) {
  let content = null;

  if (watchlist.length === 0) {
    content = (
      <div className="empty-state">
        <h3>Your watchlist is empty</h3>
        <p>Browse movies and click the + button to add them here</p>
      </div>
    );
  } else {
    content = (
      <div className="watchlist-grid">
        {watchlist.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onOpenModal={onOpenModal}
            isInWatchlist={true}
            onToggleWatchlist={() => onRemoveFromWatchlist(movie.id)}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="watchlist-page">
      <div className="watchlist-header">
        <h2>
          <Bookmark size={22} style={{ marginRight: 8, verticalAlign: 'middle' }} />
          My Watchlist
        </h2>
        <p>{watchlist.length} movies saved</p>
      </div>

      {content}
    </div>
  );
}

export default Watchlist;
