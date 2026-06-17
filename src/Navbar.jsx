import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
              Contact
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'nav-links active nav-dashboard-link' : 'nav-links nav-dashboard-link'} onClick={closeMenu}>
              Dashboard
            </NavLink>
          </li>
          <li className="nav-item nav-cta-mobile">
            <Link to="/contact" className="btn btn-primary" onClick={closeMenu}>
              Request Demo
            <Link to="/dashboard" className="btn btn-primary" onClick={closeMenu}>
              Portal Console
            </Link>
          </li>
        </ul>
        {/* CTA Button Desktop */}
        <div className="nav-cta">
          <Link to="/contact" className="btn btn-primary">
            Request Demo
          <Link to="/dashboard" className="btn btn-primary">
            Portal Console
          </Link>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;