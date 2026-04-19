/**
 * Home Page — Hero banner + multiple horizontal movie rows
 */
import { lazy, Suspense } from 'react';
import HeroBanner from '../components/HeroBanner';
import MovieRow from '../components/MovieRow';
import { useFetch } from '../hooks/useFetch';
import {
  getTrending,
  getPopular,
  getTopRated,
  getUpcoming,
  getNowPlaying,
} from '../services/api';
import styles from './Home.module.css';

export default function Home() {
  const { data: trending, loading: l1, error: e1 } = useFetch(() => getTrending('week'), []);
  const { data: popular,  loading: l2, error: e2 } = useFetch(() => getPopular(),        []);
  const { data: topRated, loading: l3, error: e3 } = useFetch(() => getTopRated(),       []);
  const { data: upcoming, loading: l4, error: e4 } = useFetch(() => getUpcoming(),       []);
  const { data: nowPlay,  loading: l5, error: e5 } = useFetch(() => getNowPlaying(),     []);

  return (
    <main className={styles.main}>
      {/* Hero Banner — uses trending movies */}
      <HeroBanner movies={trending?.results ?? []} />

      {/* Movie Rows */}
      <div className={styles.rows}>
        <MovieRow title="🔥 Trending This Week" movies={trending?.results} loading={l1} error={e1} />
        <MovieRow title="🎬 Now Playing"        movies={nowPlay?.results}  loading={l5} error={e5} />
        <MovieRow title="⭐ Popular"            movies={popular?.results}  loading={l2} error={e2} />
        <MovieRow title="🏆 Top Rated"          movies={topRated?.results} loading={l3} error={e3} />
        <MovieRow title="🗓 Coming Soon"         movies={upcoming?.results} loading={l4} error={e4} />
      </div>
    </main>
  );
}
