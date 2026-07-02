import React from 'react';
import { Link } from "react-router-dom";
import MenuIcon from '@mui/icons-material/Menu';
import './Navbar.css';

const Navbar = () => {
  return (
    <div className="nav-container">
      <header className="nav-header">
        <Link to="/">
          <img src="https://zerodha.com/static/images/logo.svg" alt="Zerodha Logo" className="nav-logo" />
        </Link>
        <nav className="nav-links">
          <Link to="/signup">Signup</Link>
          <Link to="/about">About</Link>
          <Link to="/products">Products</Link>
          <Link to="/pricing">Pricing</Link>
          <Link to="/support">Support</Link>
          <MenuIcon className="nav-icon" />
        </nav>
      </header>
    </div>
  );
};

export default Navbar;