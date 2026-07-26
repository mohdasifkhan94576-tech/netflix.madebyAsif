import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search as SearchIcon } from 'lucide-react';
import { searchMovies } from '../services/movieData';
import useDebounce from '../hooks/useDebounce';
import MovieCard from '../components/MovieCard';

function Search({ onOpenModal, watchlist, onToggleWatchlist }) {
  const [searchParams] = useSearchParams();
  let queryFromUrl = searchParams.get('q');
  if (!queryFromUrl) {
    queryFromUrl = '';
  }

  const [query, setQuery] = useState(queryFromUrl);
  const debouncedQuery = useDebounce(query, 400);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  function checkWatchlist(movieId) {
    if (!watchlist) return false;
    return watchlist.some((item) => item.id === movieId);
  }

  useEffect(() => {
    async function doSearch() {
      if (!debouncedQuery || debouncedQuery.trim() === '') {
        setResults([]);
        setSearched(false);
        return;
      }

      setLoading(true);
      setSearched(true);
      let data = await searchMovies(debouncedQuery);
      if (!data) {
        data = [];
      }
      setResults(data);
      setLoading(false);
    }

    doSearch();
  }, [debouncedQuery]);

  useEffect(() => {
    if (queryFromUrl) {
      setQuery(queryFromUrl);
    }
  }, [queryFromUrl]);

  return (
    <div className="search-page">
      <div className="search-bar-big">
        <SearchIcon size={20} color="#888" />
        <input
          type="text"
          placeholder="Search for movies, TV shows..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
        />
      </div>

      {loading && (
        <div style={{ textAlign: 'center', padding: '40px', color: '#888' }}>
          Searching...
        </div>
      )}

      {!loading && results.length > 0 && (
        <>
          <p style={{ color: '#aaa', marginBottom: 16, fontSize: '0.9rem' }}>
            Found {results.length} results for "{debouncedQuery}"
          </p>
          <div className="search-results-grid">
            {results.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                onOpenModal={onOpenModal}
                isInWatchlist={checkWatchlist(movie.id)}
                onToggleWatchlist={onToggleWatchlist}
              />
            ))}
          </div>
        </>
      )}

      {!loading && searched && results.length === 0 && (
        <div className="empty-state">
          <h3>No movies found</h3>
          <p>Try searching with different keywords</p>
        </div>
      )}

      {!loading && !searched && (
        <div className="empty-state">
          <h3>Type to search movies</h3>
          <p>Search by title, overview, or cast members</p>
        </div>
      )}
    </div>
  );
}

export default Search;
