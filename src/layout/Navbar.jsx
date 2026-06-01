import React, { useContext, useState } from 'react';
import AuthContext from '../context/AuthContext';
import { NavLink } from 'react-router-dom';
import './Navbar.css';
import NotificationCenter from '../components/NotificationCenter';
import ThemeContext from '../context/ThemeContext';

const Navbar = () => {
  const { user, logout, login } = useContext(AuthContext);
  const { theme } = useContext(ThemeContext);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      if (typeof window.showToast === 'function') {
        window.showToast('Logged out successfully');
      }
    }
  };
  const toggleNotifications = () => setShowNotifications(prev => !prev);
  const handleRoleChange = (e) => login(e.target.value);
  const role = user?.role || 'customer';
  const navItems = {
    superadmin: [
      { to: '/', label: 'Dashboard' },
      { to: '/my-tickets', label: 'All Tickets' },
      { to: '/admin/users', label: 'User Management' },
      { to: '/admin/reports', label: 'Reports' },
      { to: '/profile', label: 'Profile' },
    ],
    admin: [
      { to: '/', label: 'Dashboard' },
      { to: '/my-tickets', label: 'All Tickets' },
      { to: '/admin/users', label: 'User Management' },
      { to: '/admin/reports', label: 'Reports' },
      { to: '/profile', label: 'Profile' },
    ],
    agent: [
      { to: '/', label: 'Dashboard' },
      { to: '/my-tickets', label: 'My Tickets' },
      { to: '/raise-ticket', label: 'Raise Ticket' },
      { to: '/profile', label: 'Profile' },
    ],
    customer: [
      { to: '/', label: 'Dashboard' },
      { to: '/my-tickets', label: 'My Tickets' },
      { to: '/raise-ticket', label: 'Raise Ticket' },
      { to: '/profile', label: 'Profile' },
    ],
  };

  const navLinks = navItems[role] || [];

  return (
    <header className={`navbar ${theme === 'dark' ? 'navbar--dark' : ''}`}>
        <div className="navbar__logo">SupportDesk Pro</div>
        <button className="navbar__menu-toggle" onClick={() => setShowMenu(prev => !prev)} aria-label="Toggle navigation">
          ☰
        </button>
        <nav className={`navbar__nav ${showMenu ? 'show' : ''}`}> 
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive ? 'navbar__link navbar__link--active' : 'navbar__link'
              }
              onClick={() => setShowMenu(false)}
            >
              {item.label}
            </NavLink>
          ))}
          {/* Mobile Actions block - visible inside hamburger menu on mobile */}
          <div className="navbar__mobile-actions">
            <div className="navbar__mobile-divider" />
            <div className="navbar__mobile-item navbar__mobile-user">
              <span>User: <strong>{user?.name}</strong></span>
              <span className="navbar__mobile-role-tag">{role.toUpperCase()}</span>
            </div>
            <div className="navbar__mobile-item navbar__mobile-select-container">
              <span>Switch Role:</span>
              <select className="navbar__role-select" value={user?.role || 'customer'} onChange={(e) => { handleRoleChange(e); setShowMenu(false); }}>
                <option value="superadmin">Super Admin</option>
                <option value="admin">Admin</option>
                <option value="agent">Agent</option>
                <option value="customer">Customer</option>
              </select>
            </div>
            <div className="navbar__mobile-item navbar__mobile-buttons">
              <button className="navbar__icon" onClick={() => { toggleNotifications(); setShowMenu(false); }}>🔔 Notifications</button>
              <button className="navbar__btn" onClick={() => { handleLogout(); setShowMenu(false); }}>Logout</button>
            </div>
          </div>
        </nav>

        <div className="navbar__spacer" />
        <div className="navbar__actions">
          <select className="navbar__role-select" value={user?.role || 'customer'} onChange={handleRoleChange}>
            <option value="superadmin">Super Admin</option>
            <option value="admin">Admin</option>
            <option value="agent">Agent</option>
            <option value="customer">Customer</option>
          </select>
          <button className="navbar__icon" onClick={toggleNotifications}>🔔</button>
          <span className="navbar__name">{user?.name}</span>
          <button className="navbar__btn" onClick={handleLogout}>Logout</button>
        </div>
        {showNotifications && <NotificationCenter onClose={toggleNotifications} />}
    </header>
  );
};

export default Navbar;
