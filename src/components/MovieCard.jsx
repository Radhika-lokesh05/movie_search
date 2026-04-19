/**
 * MovieCard — Individual movie card with hover overlay and quick-action buttons
 */
import { lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { POSTER_SIZES } from '../services/api';
import styles from './MovieCard.module.css';

const PLACEHOLDER = 'https://via.placeholder.com/300x450/1a1a2e/ffffff?text=No+Image';

export default function MovieCard({ movie, size = 'md' }) {
  const navigate = useNavigate();
  const { isInWatchlist, addToWatchlist, removeFromWatchlist, isFavorite, toggleFavorite } = useApp();

  if (!movie) return null;

  const {
    id,
    title,
    poster_path,
    vote_average,
    release_date,
    overview,
  } = movie;

  const year = release_date ? release_date.slice(0, 4) : 'N/A';
  const rating = vote_average ? Number(vote_average).toFixed(1) : 'N/A';
  const posterUrl = poster_path
    ? (poster_path.startsWith('http') ? poster_path : `${POSTER_SIZES.medium}${poster_path}`)
    : PLACEHOLDER;

  const inWatchlist = isInWatchlist(id);
  const inFavorites = isFavorite(id);

  const handleWatchlist = (e) => {
    e.stopPropagation();
    inWatchlist ? removeFromWatchlist(id) : addToWatchlist(movie);
  };

  const handleFavorite = (e) => {
    e.stopPropagation();
    toggleFavorite(movie);
  };

  // Rating color: green > 7, yellow 5-7, red < 5
  const ratingColor =
    vote_average >= 7 ? '#4ade80' : vote_average >= 5 ? '#fbbf24' : '#f87171';

  return (
    <article
      className={`${styles.card} ${styles[size]}`}
      onClick={() => navigate(`/movie/${id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && navigate(`/movie/${id}`)}
      aria-label={`View details for ${title}`}
    >
      {/* Poster */}
      <div className={styles.posterWrapper}>
        <img
          src={posterUrl}
          alt={title}
          className={styles.poster}
          loading="lazy"
          onError={(e) => { e.target.src = PLACEHOLDER; }}
        />

        {/* Gradient Overlay */}
        <div className={styles.overlay}>
          {/* Quick action buttons */}
          <div className={styles.actions}>
            <button
              className={`${styles.actionBtn} ${inWatchlist ? styles.active : ''}`}
              onClick={handleWatchlist}
              title={inWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
            >
              {inWatchlist ? '✓' : '+'}
            </button>
            <button
              className={`${styles.actionBtn} ${inFavorites ? styles.favoriteActive : ''}`}
              onClick={handleFavorite}
              title={inFavorites ? 'Remove from Favorites' : 'Add to Favorites'}
            >
              {inFavorites ? '♥' : '♡'}
            </button>
          </div>

          {/* Overview snippet */}
          <p className={styles.overview}>
            {overview ? overview.slice(0, 100) + '…' : 'No description available.'}
          </p>

          <button className={styles.detailsBtn}>View Details</button>
        </div>
      </div>

      {/* Card Footer */}
      <div className={styles.info}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.meta}>
          <span className={styles.year}>{year}</span>
          <span className={styles.rating} style={{ color: ratingColor }}>
            ★ {rating}
          </span>
        </div>
      </div>
    </article>
  );
}
