/**
 * Favorites Page — Shows movies the user has marked as favorite
 */
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import styles from './Collection.module.css';

export default function Favorites() {
  const { favorites } = useApp();
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>❤️ My Favorites</h1>
        <p className={styles.sub}>{favorites.length} movie{favorites.length !== 1 ? 's' : ''} favorited</p>
      </div>

      {favorites.length === 0 ? (
        <div className={styles.empty}>
          <span>❤️</span>
          <p>No favorites yet</p>
          <small>Heart a movie to save it here</small>
          <button className={styles.browseBtn} onClick={() => navigate('/')}>Discover Movies</button>
        </div>
      ) : (
        <div className={styles.grid}>
          {favorites.map((m) => <MovieCard key={m.id} movie={m} size="lg" />)}
        </div>
      )}
    </div>
  );
}
