import React from 'react';
import '../styles/Navbar.css';

const Navbar = ({ onNavClick }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <h1>🍕 Zomato</h1>
        </div>
        <ul className="nav-menu">
          <li className="nav-item">
            <button className="nav-link" onClick={() => onNavClick('home')}>
              Home
            </button>
          </li>
          <li className="nav-item">
            <button className="nav-link" onClick={() => onNavClick('restaurants')}>
              Restaurants
            </button>
          </li>
          <li className="nav-item">
            <button className="nav-link" onClick={() => onNavClick('orders')}>
              My Orders
            </button>
          </li>
          <li className="nav-item">
            <button className="nav-link" onClick={() => onNavClick('login')}>
              Login
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
