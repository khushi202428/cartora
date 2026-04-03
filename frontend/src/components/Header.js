
import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <nav style={{ background: '#333', color: '#fff', padding: '1rem', display: 'flex', justifyContent: 'space-between' }}>
      <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold' }}>CARTORA</Link>
      <div>
        <Link to="/cart" style={{ color: '#fff', marginRight: '10px' }}>Cart</Link>
        <Link to="/login" style={{ color: '#fff' }}>Login</Link>
      </div>
    </nav>
  );
}

export default Header;