import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen((current) => !current);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="site-navbar">
      <div className="navbar-inner">
        <Link to="/" className="nav-brand" onClick={closeMenu}>
          BrevoUI
        </Link>

        <button className="nav-toggle" onClick={toggleMenu} aria-label="Toggle navigation">
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div className={`nav-links-container ${menuOpen ? 'open' : ''}`}>
          <ul className="nav-links-list">
            <li className="nav-item">
              <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={closeMenu}>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/solutions" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={closeMenu}>
                Solutions
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/products" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={closeMenu}>
                Products
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/company" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={closeMenu}>
                Company
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/contact" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={closeMenu}>
                Contact
              </NavLink>
            </li>
            <li className="nav-item nav-dashboard-link">
              <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')} onClick={closeMenu}>
                Dashboard
              </NavLink>
            </li>
          </ul>
          <div className="nav-cta">
            <Link to="/contact" className="btn btn-primary" onClick={closeMenu}>
              Request Demo
            </Link>
            <Link to="/dashboard" className="btn btn-secondary" onClick={closeMenu}>
              Portal Console
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}