import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FiShoppingCart, FiHeart, FiUser, FiMenu, FiX, FiSearch } from 'react-icons/fi';
import './Header.css';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const cartItems = useSelector((state) => state.cart.cartItems);
  const wishlistItems = useSelector((state) => state.wishlist.wishlistItems);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${searchQuery}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const navItems = [
    { name: 'Shop', path: '/shop' },
    { name: 'Our Story', path: '/our-story' },
    { name: 'Health Benefits', path: '/health-benefits' },
    { name: 'Wholesale', path: '/contact' },
    { name: 'Recipes', path: '/recipes' },
    { name: 'Vision', path: '/vision' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
      <div className="header-container">
        <div className="header-left">
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
          
          <Link to="/" className="logo">
            <span className="logo-text">WIN-DIA</span>
            <span className="logo-tagline">The Divine Healthy Crunch</span>
          </Link>
        </div>

        <nav className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          {navItems.map((item) => (
            <Link 
              key={item.name} 
              to={item.path}
              className="nav-link"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="header-right">
          <button 
            className="header-icon-btn"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            <FiSearch />
          </button>
          
          <Link to="/wishlist" className="header-icon-btn">
            <FiHeart />
            {wishlistItems.length > 0 && (
              <span className="cart-badge">{wishlistItems.length}</span>
            )}
          </Link>
          
          <Link to="/cart" className="header-icon-btn cart-btn">
            <FiShoppingCart />
            {cartItems.length > 0 && (
              <span className="cart-badge">{cartItems.length}</span>
            )}
          </Link>
          
          <Link to="/track-order" className="header-icon-btn">
            <FiUser />
          </Link>
        </div>

        {isSearchOpen && (
          <div className="search-overlay">
            <form className="search-form" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search for khakhras, health benefits..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              <button type="submit">
                <FiSearch />
              </button>
              <button 
                type="button" 
                className="search-close"
                onClick={() => setIsSearchOpen(false)}
              >
                <FiX />
              </button>
            </form>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
