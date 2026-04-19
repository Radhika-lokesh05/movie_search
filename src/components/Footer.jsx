/**
 * Footer component
 */
import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Brand */}
        <div className={styles.brand}>
          <span className={styles.logo}>🎬 CineVerse</span>
          <p className={styles.tagline}>Your ultimate movie discovery platform.</p>
        </div>

        {/* Links */}
        <nav className={styles.links}>
          <Link to="/">Home</Link>
          <Link to="/movies">Browse</Link>
          <Link to="/watchlist">Watchlist</Link>
          <Link to="/favorites">Favorites</Link>
        </nav>

        {/* Credit */}
        <p className={styles.credit}>
          Powered by{' '}
          <a href="https://www.themoviedb.org/" target="_blank" rel="noopener noreferrer">
            TMDB API
          </a>
        </p>
      </div>
    </footer>
  );
}
