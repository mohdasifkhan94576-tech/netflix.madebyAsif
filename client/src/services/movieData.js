let cachedData = null;

async function loadMoviesData() {
  if (cachedData) return cachedData;

  try {
    let response = await fetch('/movies.json');
    let data = await response.json();
    cachedData = data;
    return data;
  } catch (err) {
    console.log('movies.json load error:', err);
    return { movies: [], genres: [] };
  }
}

export function getImageUrl(path) {
  if (!path) return 'https://via.placeholder.com/400x600?text=No+Image';
  return path;
}

export function getBackdropUrl(path) {
  if (!path) return 'https://via.placeholder.com/1280x720?text=No+Image';
  return path;
}

export async function getTrending() {
  let data = await loadMoviesData();
  let sorted = [...data.movies].sort((a, b) => b.vote_average - a.vote_average);
  return sorted.slice(0, 10);
}

export async function getTopRated() {
  let data = await loadMoviesData();
  let sorted = [...data.movies].sort((a, b) => b.vote_average - a.vote_average);
  return sorted;
}

export async function getPopular() {
  let data = await loadMoviesData();
  let shuffled = [...data.movies].sort(() => Math.random() - 0.5);
  return shuffled;
}

export async function getByGenre(genreIdOrName) {
  let data = await loadMoviesData();
  let filtered = data.movies.filter((movie) => {
    if (typeof genreIdOrName === 'number') {
      if (movie.genre_ids && movie.genre_ids.includes(genreIdOrName)) return true;
      if (movie.genres && movie.genres.some(g => g.id === genreIdOrName)) return true;
    }
    let searchStr = String(genreIdOrName).toLowerCase();
    if (movie.genres && movie.genres.some(g => g.name.toLowerCase().includes(searchStr))) return true;

    return false;
  });

  if (!filtered || filtered.length === 0) {
    let shuffled = [...data.movies].sort((a, b) => (a.id * 7) % 13 - (b.id * 7) % 13);
    return shuffled.slice(0, 10);
  }

  return filtered;
}

export async function getMovieDetails(movieId) {
  let data = await loadMoviesData();
  let movie = data.movies.find((m) => m.id === movieId);

  if (!movie) return null;

  let similarMovies = data.movies.filter((m) => m.id !== movieId);

  return {
    ...movie,
    credits: {
      cast: movie.cast || []
    },
    videos: {
      results: [
        {
          key: 'dQw4w9WgXcQ',
          site: 'YouTube',
          type: 'Trailer'
        }
      ]
    },
    similar: {
      results: similarMovies
    }
  };
}

export async function searchMovies(query) {
  if (!query || query.trim() === '') return [];
  let data = await loadMoviesData();
  let q = query.toLowerCase().trim();

  let filtered = data.movies.filter((movie) => {
    let matchTitle = movie.title && movie.title.toLowerCase().includes(q);
    let matchOverview = movie.overview && movie.overview.toLowerCase().includes(q);

    let matchCast = false;
    if (movie.cast) {
      matchCast = movie.cast.some((c) => c.name.toLowerCase().includes(q) || c.character.toLowerCase().includes(q));
    }

    return matchTitle || matchOverview || matchCast;
  });

  return filtered;
}
