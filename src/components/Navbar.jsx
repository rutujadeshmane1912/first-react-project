import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import "../css/Navbar.css";

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className='nav_container'>

      {/* Logo */}
      <div className='nav_logo'>
        <h2>site</h2>
      </div>

      {/* Hamburger */}
      <div 
        className='hamburger'
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>

      {/* Nav Links */}
      <ul className={menuOpen ? "nav_links active" : "nav_links"}>
        <li>
          <Link to="/home">Home</Link>
        </li>

        <li>
          <Link to="/about">About</Link>
        </li>

        <li>
          <Link to="/product">Product</Link>
        </li>

        <li>
          <Link to="/shop">Shop</Link>
        </li>

        <li>
          <Link to="/article">Article</Link>
        </li>
      </ul>

    </nav>
  );
}

export default Navbar;