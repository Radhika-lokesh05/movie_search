/**
 * HeroBanner — Full-screen hero section featuring a trending movie
 * Auto-cycles through top 5 trending movies every 7 seconds
 */
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { BACKDROP_SIZES } from '../services/api';
import styles from './HeroBanner.module.css';

export default function HeroBanner({ movies = [] }) {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);
  const navigate = useNavigate();
  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useApp();

  const featured = movies.slice(0, 5);

  // Auto-cycle every 7 s
  useEffect(() => {
    if (featured.length < 2) return;
    const id = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setCurrent((c) => (c + 1) % featured.length);
        setFading(false);
      }, 400);
    }, 7000);
    return () => clearInterval(id);
  }, [featured.length]);

  if (!featured.length) {
    return <div className={styles.placeholder}><div className={styles.spinner} /></div>;
  }

  const movie = featured[current];
  const {
    id,
    title,
    overview,
    backdrop_path,
    vote_average,
    release_date,
    genre_ids,
  } = movie;

  const backdropUrl = backdrop_path
    ? (backdrop_path.startsWith('http') ? backdrop_path : `${BACKDROP_SIZES.large}${backdrop_path}`)
    : null;

  const year = release_date?.slice(0, 4) ?? '';
  const rating = vote_average ? Number(vote_average).toFixed(1) : '';

  const inWatchlist = isInWatchlist(id);

  return (
    <div className={`${styles.hero} ${fading ? styles.fading : ''}`}>
      {/* Background */}
      {backdropUrl && (
        <img src={backdropUrl} alt={title} className={styles.backdrop} />
      )}
      <div className={styles.gradientOverlay} />

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.badges}>
          <span className={styles.badgeTrending}>🔥 Trending</span>
          {year && <span className={styles.badgeYear}>{year}</span>}
          {rating && (
            <span className={styles.badgeRating}>★ {rating}</span>
          )}
        </div>

        <h1 className={styles.movieTitle}>{title}</h1>

        <p className={styles.overview}>
          {overview?.length > 200 ? overview.slice(0, 200) + '…' : overview}
        </p>

        <div className={styles.buttons}>
          <button
            className={styles.playBtn}
            onClick={() => navigate(`/movie/${id}`)}
          >
            ▶ Watch Now
          </button>
          <button
            className={`${styles.watchlistBtn} ${inWatchlist ? styles.inWatchlist : ''}`}
            onClick={() =>
              inWatchlist ? removeFromWatchlist(id) : addToWatchlist(movie)
            }
          >
            {inWatchlist ? '✓ In Watchlist' : '+ Watchlist'}
          </button>
        </div>
      </div>

      {/* Dot indicators */}
      <div className={styles.dots}>
        {featured.map((_, i) => (
          <button
            key={i}
            className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
            onClick={() => { setFading(true); setTimeout(() => { setCurrent(i); setFading(false); }, 350); }}
            aria-label={`Show movie ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
