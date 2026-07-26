import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MovieModal from './components/MovieModal';

import Home from './pages/Home';
import Search from './pages/Search';
import Watchlist from './pages/Watchlist';

function App() {
  const [modalMovie, setModalMovie] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    try {
      let rawData = localStorage.getItem('myMovies_watchlist');
      let saved = [];
      if (rawData) {
        saved = JSON.parse(rawData);
      }
      setWatchlist(saved);
    } catch (err) {
      console.log('watchlist load error:', err);
      setWatchlist([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('myMovies_watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  function openModal(movie) {
    setModalMovie(movie);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    setIsModalOpen(false);
    setModalMovie(null);
    document.body.style.overflow = '';
  }

  function toggleWatchlist(movie) {
    let exists = watchlist.some((m) => m.id === movie.id);

    if (exists) {
      let updated = watchlist.filter((m) => m.id !== movie.id);
      setWatchlist(updated);
    } else {
      let titleStr = movie.title;
      if (!titleStr) {
        titleStr = movie.name;
      }
      let genreList = movie.genre_ids;
      if (!genreList) {
        genreList = [];
      }

      let movieData = {
        id: movie.id,
        title: titleStr,
        poster_path: movie.poster_path,
        backdrop_path: movie.backdrop_path,
        release_date: movie.release_date,
        vote_average: movie.vote_average,
        overview: movie.overview,
        genre_ids: genreList
      };
      setWatchlist([...watchlist, movieData]);
    }
  }

  function removeFromWatchlist(movieId) {
    let updated = watchlist.filter((m) => m.id !== movieId);
    setWatchlist(updated);
  }

  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', background: '#141414' }}>
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={
              <Home
                onOpenModal={openModal}
                watchlist={watchlist}
                onToggleWatchlist={toggleWatchlist}
              />
            }
          />
          <Route
            path="/search"
            element={
              <Search
                onOpenModal={openModal}
                watchlist={watchlist}
                onToggleWatchlist={toggleWatchlist}
              />
            }
          />
          <Route
            path="/watchlist"
            element={
              <Watchlist
                watchlist={watchlist}
                onRemoveFromWatchlist={removeFromWatchlist}
                onOpenModal={openModal}
              />
            }
          />
        </Routes>

        <Footer />

        <MovieModal
          movie={modalMovie}
          isOpen={isModalOpen}
          onClose={closeModal}
          watchlist={watchlist}
          onToggleWatchlist={toggleWatchlist}
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
