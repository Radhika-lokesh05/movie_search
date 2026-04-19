/**
 * MovieRow — Horizontally scrollable row of movie cards with arrow navigation
 */
import { useRef } from 'react';
import MovieCard from './MovieCard';
import SkeletonCard from './SkeletonCard';
import styles from './MovieRow.module.css';

export default function MovieRow({ title, movies, loading, error }) {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    const el = rowRef.current;
    if (!el) return;
    el.scrollBy({ left: direction === 'left' ? -600 : 600, behavior: 'smooth' });
  };

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          <span className={styles.accent} />
          {title}
        </h2>
        <div className={styles.arrows}>
          <button onClick={() => scroll('left')} aria-label="Scroll left"  className={styles.arrow}>‹</button>
          <button onClick={() => scroll('right')} aria-label="Scroll right" className={styles.arrow}>›</button>
        </div>
      </div>

      {error && (
        <p className={styles.error}>⚠ Could not load {title}. Check your API key or network.</p>
      )}

      <div className={styles.row} ref={rowRef}>
        {loading ? (
          <SkeletonCard count={8} />
        ) : (
          movies?.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))
        )}
      </div>
    </section>
  );
}
