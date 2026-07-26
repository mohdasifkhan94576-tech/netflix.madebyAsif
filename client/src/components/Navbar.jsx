import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Menu, X, Bookmark } from 'lucide-react';

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    function handleScroll() {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    }
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    let query = searchText.trim();
    if (query !== '') {
      navigate(`/search?q=${encodeURIComponent(query)}`);
      setMenuOpen(false);
    }
  }

  function handleLogoClick() {
    setMenuOpen(false);
  }

  function handleLinkClick() {
    setMenuOpen(false);
  }

  function handleToggleMenu() {
    if (menuOpen) {
      setMenuOpen(false);
    } else {
      setMenuOpen(true);
    }
  }

  let navClass = 'main-navbar';
  if (scrolled) {
    navClass = 'main-navbar scrolled';
  }

  let navLinksClass = 'nav-links';
  if (menuOpen) {
    navLinksClass = 'nav-links open';
  }

  let homeLinkClass = '';
  if (location.pathname === '/') {
    homeLinkClass = 'active';
  }

  let searchLinkClass = '';
  if (location.pathname === '/search') {
    searchLinkClass = 'active';
  }

  let watchlistLinkClass = '';
  if (location.pathname === '/watchlist') {
    watchlistLinkClass = 'active';
  }

  let menuIcon = <Menu size={22} />;
  if (menuOpen) {
    menuIcon = <X size={22} />;
  }

  return (
    <nav className={navClass}>
      <Link to="/" className="nav-logo" onClick={handleLogoClick}>
        NETFLIX
      </Link>

      <ul className={navLinksClass}>
        <li>
          <Link
            to="/"
            className={homeLinkClass}
            onClick={handleLinkClick}
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/search"
            className={searchLinkClass}
            onClick={handleLinkClick}
          >
            Search
          </Link>
        </li>
        <li>
          <Link
            to="/watchlist"
            className={watchlistLinkClass}
            onClick={handleLinkClick}
          >
            <Bookmark size={14} style={{ marginRight: 4 }} />
            My List
          </Link>
        </li>
      </ul>

      <form onSubmit={handleSearch} className="nav-search-box">
        <Search size={16} color="#888" />
        <input
          type="text"
          placeholder="Search movies..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </form>

      <button
        className="hamburger-btn"
        onClick={handleToggleMenu}
      >
        {menuIcon}
      </button>
    </nav>
  );
}

export default Navbar;
