/**
 * Search Page — Shows real-time debounced search results
 */
import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { useDebounce } from '../hooks/useDebounce';
import { searchMovies } from '../services/api';
import MovieCard from '../components/MovieCard';
import SkeletonCard from '../components/SkeletonCard';
import styles from './Search.module.css';

export default function Search() {
  const { searchQuery } = useApp();
  const debouncedQuery = useDebounce(searchQuery, 450);

  const [movies, setMovies]   = useState([]);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);
  const [page,    setPage]    = useState(1);
  const [total,   setTotal]   = useState(0);
  const [hasMore, setHasMore] = useState(false);

  // Reset + fetch when query changes
  useEffect(() => {
    if (!debouncedQuery.trim()) {
      setMovies([]);
      setTotal(0);
      return;
    }
    setLoading(true);
    setError(null);
    setPage(1);

    searchMovies(debouncedQuery, 1)
      .then((data) => {
        setMovies(data.results ?? []);
        setTotal(data.total_results ?? 0);
        setHasMore(data.page < data.total_pages);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [debouncedQuery]);

  // Load more (page++)
  const loadMore = () => {
    const nextPage = page + 1;
    setLoading(true);
    searchMovies(debouncedQuery, nextPage)
      .then((data) => {
        setMovies((prev) => [...prev, ...(data.results ?? [])]);
        setPage(nextPage);
        setHasMore(nextPage < data.total_pages);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  const noResults = !loading && debouncedQuery && movies.length === 0;

  return (
    <div className={styles.page}>
      {/* Search heading */}
      <div className={styles.heading}>
        {debouncedQuery ? (
          <>
            <h1>
              Results for <span className={styles.queryHighlight}>"{debouncedQuery}"</span>
            </h1>
            {total > 0 && <p className={styles.count}>{total.toLocaleString()} movies found</p>}
          </>
        ) : (
          <h1>Search Movies</h1>
        )}
      </div>

      {/* Error */}
      {error && <p className={styles.error}>⚠ {error}</p>}

      {/* No results */}
      {noResults && (
        <div className={styles.empty}>
          <span>🎬</span>
          <p>No movies found for "{debouncedQuery}"</p>
          <small>Try a different title or check your spelling.</small>
        </div>
      )}

      {/* Empty state (no query) */}
      {!debouncedQuery && !loading && (
        <div className={styles.emptyQuery}>
          <span className={styles.searchIcon}>🔍</span>
          <p>Start typing to search movies…</p>
        </div>
      )}

      {/* Results grid */}
      <div className={styles.grid}>
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} size="lg" />
        ))}
        {loading && <SkeletonCard count={8} />}
      </div>

      {/* Load More */}
      {hasMore && !loading && (
        <div className={styles.loadMoreWrapper}>
          <button className={styles.loadMore} onClick={loadMore}>
            Load More
          </button>
        </div>
      )}
    </div>
  );
}
