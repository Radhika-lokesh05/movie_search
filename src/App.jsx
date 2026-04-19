/**
 * App.jsx — Root component
 * Sets up React Router, AppProvider (global state), lazy-loaded pages,
 * Navbar, Footer, and scroll-to-top on route change.
 */
import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// ── Lazy-loaded pages ────────────────────────────────────────
const Home        = lazy(() => import('./pages/Home'));
const Search      = lazy(() => import('./pages/Search'));
const MovieDetail = lazy(() => import('./pages/MovieDetail'));
const Movies      = lazy(() => import('./pages/Movies'));
const Watchlist   = lazy(() => import('./pages/Watchlist'));
const Favorites   = lazy(() => import('./pages/Favorites'));

// ── Scroll to top on every navigation ───────────────────────
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [pathname]);
  return null;
}

// ── Full-screen loader shown during code-splitting ───────────
function PageLoader() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--bg)',
    }}>
      <div style={{
        width: 52,
        height: 52,
        border: '3px solid rgba(255,255,255,0.08)',
        borderTopColor: '#e50914',
        borderRadius: '50%',
        animation: 'spin 0.85s linear infinite',
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

// ── Route layout wrapper ─────────────────────────────────────
function Layout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />

      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/"           element={<Home />} />
          <Route path="/search"     element={<Search />} />
          <Route path="/movies"     element={<Movies />} />
          <Route path="/movie/:id"  element={<MovieDetail />} />
          <Route path="/watchlist"  element={<Watchlist />} />
          <Route path="/favorites"  element={<Favorites />} />
          {/* Catch-all → home */}
          <Route path="*"           element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>

      <Footer />
    </>
  );
}

// ── App root ─────────────────────────────────────────────────
export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Layout />
      </AppProvider>
    </BrowserRouter>
  );
}
