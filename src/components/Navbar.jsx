import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, HeartPulse, Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled glass-panel' : ''}`}>
      <div className="container nav-container">
        <Link to="/" className="brand" onClick={closeMenu}>
          <HeartPulse size={32} className="brand-icon text-primary" />
          <div className="brand-text">
            <span className="brand-name">Apex</span>
            <span className="brand-sub">Superspeciality Hospital</span>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="nav-links desktop-only">
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
          <Link to="/doctors" className={location.pathname === '/doctors' ? 'active' : ''}>Doctors</Link>
          <Link to="/services" className={location.pathname === '/services' ? 'active' : ''}>Services</Link>
          <Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>Contact</Link>
        </div>

        <div className="nav-actions desktop-only">
          <div className="emergency-contact">
            <Phone size={18} />
            <a href="tel:+15551234567">+1 (555) 123-4567</a>
          </div>
          <Link to="/appointment" className="btn btn-primary">Book Appointment</Link>
        </div>

        {/* Mobile Toggle */}
        <button className="mobile-toggle mobile-only" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu glass-panel animate-fade-in">
          <Link to="/" onClick={closeMenu} className={location.pathname === '/' ? 'active' : ''}>Home</Link>
          <Link to="/doctors" onClick={closeMenu} className={location.pathname === '/doctors' ? 'active' : ''}>Doctors</Link>
          <Link to="/services" onClick={closeMenu} className={location.pathname === '/services' ? 'active' : ''}>Services</Link>
          <Link to="/contact" onClick={closeMenu} className={location.pathname === '/contact' ? 'active' : ''}>Contact</Link>
          <Link to="/appointment" onClick={closeMenu} className="btn btn-primary mt-4">Book Appointment</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
