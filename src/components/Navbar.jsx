/**
 * Navbar — Top navigation bar with logo, search, theme toggle, and nav links
 */
import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { searchQuery, setSearchQuery, toggleTheme, theme, watchlist, favorites } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const searchRef = useRef(null);

  // Shrink navbar on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Focus search input when opened
  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const handleSearch = (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (val.trim() && location.pathname !== '/search') {
      navigate('/search');
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate('/search');
  };

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        {/* Logo */}
        <Link to="/" className={styles.logo} onClick={() => setSearchQuery('')}>
          <span className={styles.logoIcon}>🎬</span>
          <span className={styles.logoText}>CineVerse</span>
        </Link>

        {/* Desktop Nav Links */}
        <ul className={styles.navLinks}>
          <li><Link to="/" className={location.pathname === '/' ? styles.active : ''}>Home</Link></li>
          <li><Link to="/movies" className={location.pathname.startsWith('/movies') ? styles.active : ''}>Movies</Link></li>
          <li>
            <Link to="/watchlist" className={location.pathname === '/watchlist' ? styles.active : ''}>
              Watchlist {watchlist.length > 0 && <span className={styles.badge}>{watchlist.length}</span>}
            </Link>
          </li>
          <li>
            <Link to="/favorites" className={location.pathname === '/favorites' ? styles.active : ''}>
              Favorites {favorites.length > 0 && <span className={styles.badge}>{favorites.length}</span>}
            </Link>
          </li>
        </ul>

        {/* Right Controls */}
        <div className={styles.controls}>
          {/* Search */}
          <form
            onSubmit={handleSearchSubmit}
            className={`${styles.searchForm} ${searchOpen ? styles.searchOpen : ''}`}
          >
            <input
              ref={searchRef}
              type="text"
              placeholder="Search movies..."
              value={searchQuery}
              onChange={handleSearch}
              className={styles.searchInput}
            />
            <button
              type="button"
              className={styles.searchToggle}
              onClick={() => setSearchOpen((v) => !v)}
              aria-label="Toggle search"
            >
              {searchOpen ? '✕' : '🔍'}
            </button>
          </form>

          {/* Theme toggle */}
          <button
            className={styles.themeBtn}
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          {/* Hamburger (mobile) */}
          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menu"
          >
            <span className={menuOpen ? styles.bar1Open : ''} />
            <span className={menuOpen ? styles.bar2Open : ''} />
            <span className={menuOpen ? styles.bar3Open : ''} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/movies" onClick={() => setMenuOpen(false)}>Movies</Link>
          <Link to="/watchlist" onClick={() => setMenuOpen(false)}>
            Watchlist {watchlist.length > 0 && <span className={styles.badge}>{watchlist.length}</span>}
          </Link>
          <Link to="/favorites" onClick={() => setMenuOpen(false)}>
            Favorites {favorites.length > 0 && <span className={styles.badge}>{favorites.length}</span>}
          </Link>
        </div>
      )}
    </nav>
  );
}
