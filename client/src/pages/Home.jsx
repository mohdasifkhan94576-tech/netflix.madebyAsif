import React, { useState, useEffect } from 'react';
import HeroBanner from '../components/HeroBanner';
import MovieRow from '../components/MovieRow';
import { getTrending, getTopRated, getPopular, getByGenre } from '../services/movieData';

function Home({ onOpenModal, watchlist, onToggleWatchlist }) {
  const [trending, setTrending] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [popular, setPopular] = useState([]);
  const [actionMovies, setActionMovies] = useState([]);
  const [comedyMovies, setComedyMovies] = useState([]);
  const [horrorMovies, setHorrorMovies] = useState([]);
  const [scifiMovies, setScifiMovies] = useState([]);
  const [romanceMovies, setRomanceMovies] = useState([]);
  const [dramaMovies, setDramaMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAllData() {
      setLoading(true);
      try {
        let [trendData, topData, popData, actionData, comedyData, horrorData, scifiData, romanceData, dramaData] =
          await Promise.all([
            getTrending(),
            getTopRated(),
            getPopular(),
            getByGenre('Action'),
            getByGenre('Comedy'),
            getByGenre('Horror'),
            getByGenre('Sci-Fi'),
            getByGenre('Romance'),
            getByGenre('Drama'),
          ]);

        setTrending(trendData);
        setTopRated(topData);
        setPopular(popData);
        setActionMovies(actionData);
        setComedyMovies(comedyData);
        setHorrorMovies(horrorData);
        setScifiMovies(scifiData);
        setRomanceMovies(romanceData);
        setDramaMovies(dramaData);
      } catch (err) {
        console.log('error fetching home data:', err);
      }
      setLoading(false);
    }

    fetchAllData();
  }, []);

  if (loading) {
    return (
      <div style={{ paddingTop: '80px' }}>
        <div className="skeleton-box" style={{ width: '100%', height: '70vh' }}></div>
        <div style={{ padding: '20px 4%' }}>
          <div className="skeleton-box" style={{ width: '200px', height: '24px', marginBottom: 14 }}></div>
          <div style={{ display: 'flex', gap: 8 }}>
            {[1,2,3,4,5].map(i => (
              <div key={i} className="skeleton-box" style={{ width: 240, height: 135, flexShrink: 0 }}></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <HeroBanner movies={trending} onClickInfo={onOpenModal} />

      <MovieRow
        title="Trending Now"
        movies={trending}
        onOpenModal={onOpenModal}
        watchlist={watchlist}
        onToggleWatchlist={onToggleWatchlist}
      />

      <MovieRow
        title="Popular on Netflix"
        movies={popular}
        onOpenModal={onOpenModal}
        watchlist={watchlist}
        onToggleWatchlist={onToggleWatchlist}
      />

      <MovieRow
        title="Top Rated"
        movies={topRated}
        onOpenModal={onOpenModal}
        watchlist={watchlist}
        onToggleWatchlist={onToggleWatchlist}
      />

      <MovieRow
        title="Action Blockbusters"
        movies={actionMovies}
        onOpenModal={onOpenModal}
        watchlist={watchlist}
        onToggleWatchlist={onToggleWatchlist}
      />

      <MovieRow
        title="Comedy Movies"
        movies={comedyMovies}
        onOpenModal={onOpenModal}
        watchlist={watchlist}
        onToggleWatchlist={onToggleWatchlist}
      />

      <MovieRow
        title="Horror & Thriller"
        movies={horrorMovies}
        onOpenModal={onOpenModal}
        watchlist={watchlist}
        onToggleWatchlist={onToggleWatchlist}
      />

      <MovieRow
        title="Sci-Fi & Fantasy"
        movies={scifiMovies}
        onOpenModal={onOpenModal}
        watchlist={watchlist}
        onToggleWatchlist={onToggleWatchlist}
      />

      <MovieRow
        title="Romantic Hits"
        movies={romanceMovies}
        onOpenModal={onOpenModal}
        watchlist={watchlist}
        onToggleWatchlist={onToggleWatchlist}
      />

      <MovieRow
        title="Drama & Emotional Movies"
        movies={dramaMovies}
        onOpenModal={onOpenModal}
        watchlist={watchlist}
        onToggleWatchlist={onToggleWatchlist}
      />
    </div>
  );
}

export default Home;
