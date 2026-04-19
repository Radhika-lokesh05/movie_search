/**
 * MovieDetail Page — Full detail view with backdrop, trailer, cast, and similar movies
 */
import { useParams, useNavigate } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { getMovieDetails, getTrailerKey, BACKDROP_SIZES, POSTER_SIZES, IMAGE_BASE_URL } from '../services/api';
import { useApp } from '../context/AppContext';
import MovieCard from '../components/MovieCard';
import styles from './MovieDetail.module.css';

const PLACEHOLDER_POSTER = 'https://via.placeholder.com/300x450/1a1a2e/ffffff?text=No+Image';
const PLACEHOLDER_AVATAR = 'https://via.placeholder.com/80x80/2a2a3e/ffffff?text=?';

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isInWatchlist, addToWatchlist, removeFromWatchlist, isFavorite, toggleFavorite } = useApp();

  const { data: movie, loading, error } = useFetch(
    () => getMovieDetails(id),
    [id]
  );

  if (loading) return <div className={styles.loadingScreen}><div className={styles.spinner} /></div>;
  if (error)   return <div className={styles.errorScreen}>⚠ {error}</div>;
  if (!movie)  return null;

  const {
    title, overview, backdrop_path, poster_path,
    vote_average, release_date, runtime, genres,
    videos, credits, similar,
    budget, revenue, status,
  } = movie;

  const trailerKey   = getTrailerKey(videos);
  const cast         = credits?.cast?.slice(0, 8) ?? [];
  const similarMovies = similar?.results?.slice(0, 10) ?? [];

  const backdropUrl = backdrop_path ? `${BACKDROP_SIZES.large}${backdrop_path}` : null;
  const posterUrl   = poster_path   ? `${POSTER_SIZES.large}${poster_path}`    : PLACEHOLDER_POSTER;
  const year        = release_date?.slice(0, 4) ?? '';
  const rating      = vote_average?.toFixed(1) ?? 'N/A';
  const runtimeStr  = runtime ? `${Math.floor(runtime / 60)}h ${runtime % 60}m` : 'N/A';

  const inWatchlist = isInWatchlist(movie.id);
  const inFavorites = isFavorite(movie.id);

  const ratingColor = vote_average >= 7 ? '#4ade80' : vote_average >= 5 ? '#fbbf24' : '#f87171';

  return (
    <div className={styles.page}>
      {/* ── Backdrop ──────────────────────────────────── */}
      {backdropUrl && (
        <div className={styles.backdropWrapper}>
          <img src={backdropUrl} alt={title} className={styles.backdrop} />
          <div className={styles.backdropGradient} />
        </div>
      )}

      {/* ── Back Button ───────────────────────────────── */}
      <button className={styles.backBtn} onClick={() => navigate(-1)}>← Back</button>

      {/* ── Main Content ──────────────────────────────── */}
      <div className={styles.container}>
        {/* Poster + Info */}
        <div className={styles.top}>
          <img src={posterUrl} alt={title} className={styles.poster} />

          <div className={styles.info}>
            <div className={styles.genreTags}>
              {genres?.map((g) => (
                <span key={g.id} className={styles.genreTag}>{g.name}</span>
              ))}
            </div>

            <h1 className={styles.title}>{title}</h1>

            <div className={styles.metaRow}>
              <span className={styles.ratingBadge} style={{ color: ratingColor }}>★ {rating}</span>
              <span className={styles.metaItem}>{year}</span>
              <span className={styles.metaItem}>⏱ {runtimeStr}</span>
              {status && <span className={styles.statusBadge}>{status}</span>}
            </div>

            <p className={styles.overview}>{overview}</p>

            {/* Stats */}
            <div className={styles.stats}>
              {budget > 0 && (
                <div className={styles.stat}>
                  <span className={styles.statLabel}>Budget</span>
                  <span className={styles.statValue}>${(budget / 1e6).toFixed(1)}M</span>
                </div>
              )}
              {revenue > 0 && (
                <div className={styles.stat}>
                  <span className={styles.statLabel}>Revenue</span>
                  <span className={styles.statValue}>${(revenue / 1e6).toFixed(1)}M</span>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className={styles.actions}>
              <button
                className={`${styles.btn} ${styles.btnPrimary}`}
                onClick={() => inWatchlist ? removeFromWatchlist(movie.id) : addToWatchlist(movie)}
              >
                {inWatchlist ? '✓ In Watchlist' : '+ Watchlist'}
              </button>
              <button
                className={`${styles.btn} ${styles.btnSecondary} ${inFavorites ? styles.favorited : ''}`}
                onClick={() => toggleFavorite(movie)}
              >
                {inFavorites ? '♥ Favorited' : '♡ Favorite'}
              </button>
            </div>
          </div>
        </div>

        {/* ── Trailer ───────────────────────────────────── */}
        {trailerKey && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>🎬 Trailer</h2>
            <div className={styles.trailerWrapper}>
              <iframe
                src={`https://www.youtube.com/embed/${trailerKey}?rel=0&modestbranding=1`}
                title="Movie Trailer"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className={styles.trailer}
              />
            </div>
          </section>
        )}

        {/* ── Cast ──────────────────────────────────────── */}
        {cast.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>🎭 Top Cast</h2>
            <div className={styles.castScroll}>
              {cast.map((person) => (
                <div key={person.id} className={styles.castCard}>
                  <img
                    src={person.profile_path
                      ? `${IMAGE_BASE_URL}/w185${person.profile_path}`
                      : PLACEHOLDER_AVATAR}
                    alt={person.name}
                    className={styles.castPhoto}
                    loading="lazy"
                    onError={(e) => { e.target.src = PLACEHOLDER_AVATAR; }}
                  />
                  <p className={styles.castName}>{person.name}</p>
                  <p className={styles.castChar}>{person.character}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Similar Movies ─────────────────────────────── */}
        {similarMovies.length > 0 && (
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>🍿 Similar Movies</h2>
            <div className={styles.similarScroll}>
              {similarMovies.map((m) => (
                <MovieCard key={m.id} movie={m} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
