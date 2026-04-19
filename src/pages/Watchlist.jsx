/**
 * Watchlist Page — Shows movies the user has saved to watch later
 */
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import MovieCard from '../components/MovieCard';
import styles from './Collection.module.css';

export default function Watchlist() {
  const { watchlist, removeFromWatchlist } = useApp();
  const navigate = useNavigate();

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1>📋 My Watchlist</h1>
        <p className={styles.sub}>{watchlist.length} movie{watchlist.length !== 1 ? 's' : ''} saved</p>
      </div>

      {watchlist.length === 0 ? (
        <div className={styles.empty}>
          <span>📋</span>
          <p>Your watchlist is empty</p>
          <small>Add movies from the home page or search results</small>
          <button className={styles.browseBtn} onClick={() => navigate('/')}>Browse Movies</button>
        </div>
      ) : (
        <div className={styles.grid}>
          {watchlist.map((m) => <MovieCard key={m.id} movie={m} size="lg" />)}
        </div>
      )}
    </div>
  );
}
