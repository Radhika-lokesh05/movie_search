/**
 * Movies Browse Page — Filter by genre, sort, paginate
 */
import { useState } from 'react';
import { useFetch } from '../hooks/useFetch';
import { getGenres, getMoviesByGenre, getPopular } from '../services/api';
import MovieCard from '../components/MovieCard';
import SkeletonCard from '../components/SkeletonCard';
import styles from './Movies.module.css';

export default function Movies() {
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [page, setPage] = useState(1);

  const { data: genresData } = useFetch(() => getGenres(), []);

  // Fetch by genre or popular
  const { data: movieData, loading, error } = useFetch(
    () => selectedGenre ? getMoviesByGenre(selectedGenre, page) : getPopular(page),
    [selectedGenre, page]
  );

  const movies = movieData?.results ?? [];
  const totalPages = movieData?.total_pages ?? 1;

  const handleGenre = (id) => {
    setSelectedGenre(id);
    setPage(1);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>Browse Movies</h1>
        <p className={styles.sub}>Explore by genre — {movieData?.total_results?.toLocaleString() ?? 0} movies</p>
      </div>

      {/* Genre Filter Chips */}
      <div className={styles.genres}>
        <button
          className={`${styles.chip} ${!selectedGenre ? styles.chipActive : ''}`}
          onClick={() => handleGenre(null)}
        >
          All
        </button>
        {genresData?.map((g) => (
          <button
            key={g.id}
            className={`${styles.chip} ${selectedGenre === g.id ? styles.chipActive : ''}`}
            onClick={() => handleGenre(g.id)}
          >
            {g.name}
          </button>
        ))}
      </div>

      {error && <p className={styles.error}>⚠ {error}</p>}

      {/* Grid */}
      <div className={styles.grid}>
        {loading ? (
          <SkeletonCard count={20} />
        ) : (
          movies.map((movie) => <MovieCard key={movie.id} movie={movie} size="lg" />)
        )}
      </div>

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <div className={styles.pagination}>
          <button
            className={styles.pageBtn}
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            ← Prev
          </button>
          <span className={styles.pageInfo}>Page {page} of {Math.min(totalPages, 500)}</span>
          <button
            className={styles.pageBtn}
            disabled={page >= totalPages || page >= 500}
            onClick={() => setPage((p) => p + 1)}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
