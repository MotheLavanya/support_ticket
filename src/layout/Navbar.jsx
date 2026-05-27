import React from 'react';
import './Navbar.css';

const Navbar = ({ user }) => {
  const handleLogout = () => {
    // Placeholder logout logic
    console.log('Logout');
  };

  return (
    <header className="navbar">
      <div className="navbar__logo">SupportDesk Pro</div>
      <div className="navbar__spacer" />
      <div className="navbar__user">
        <span className="navbar__name">{user.name}</span>
        <button className="navbar__btn" onClick={handleLogout}>Logout</button>
      </div>
    </header>
  );
};

export default Navbar;
