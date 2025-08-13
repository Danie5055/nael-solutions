// src/components/Header.jsx
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const location = useLocation();

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo and brand */}
        <div className="logo-section">
          <img src="/images/nael-logo.png" alt="NAEL Logo" className="logo" />
          <h2 className="brand">NAEL SOLUTIONS</h2>
        </div>

        {/* Navigation */}
        <nav className="nav">
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
            Home
          </Link>
          <a href="#resources">Resources</a>
          <a href="#educators">Educators</a>
          <a href="#performance">Support</a>
          <a href="#contact">Contact</a>
          <Link
            to="/NotesAndTrainers"
            className={location.pathname === '/NotesAndTrainers' ? 'active notes-link' : 'notes-link'}
          >
            Notes and Trainers
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
