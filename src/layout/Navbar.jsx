import React, { useContext, useState } from 'react';
import './Navbar.css';
import AuthContext from '../context/AuthContext';
import NotificationCenter from '../components/NotificationCenter';
import ThemeContext from '../context/ThemeContext';

const Navbar = ({ toggleSidebar, isSidebarOpen }) => {
  const { user, logout, login } = useContext(AuthContext);
  const { toggleTheme, theme } = useContext(ThemeContext);
  const [showNotifications, setShowNotifications] = useState(false);

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      // Show a toast notification after logout
      if (typeof window.showToast === 'function') {
        window.showToast('Logged out successfully');
      }
    }
  };

  const toggleNotifications = () => {
    setShowNotifications(prev => !prev);
  };

  const handleRoleChange = (e) => {
    const selectedRole = e.target.value;
    login(selectedRole);
  };

  return (
    <header className={`navbar ${theme === 'dark' ? 'navbar--dark' : ''}`}>
      <div className="navbar__logo">SupportDesk Pro</div>
      <button className="navbar__theme-toggle" onClick={toggleTheme}>
        {theme === 'dark' ? '🌙' : '☀️'}
      </button>
      {/* Mobile menu toggle – hamburger when closed, cross when open */}
      <button className="navbar__menu-toggle" onClick={toggleSidebar}>
        {isSidebarOpen ? '✕' : '☰'}
      </button>
      <select className="navbar__role-select" value={user?.role || 'customer'} onChange={handleRoleChange}>
        <option value="superadmin">Super Admin</option>
        <option value="admin">Admin</option>
        <option value="agent">Agent</option>
        <option value="customer">Customer</option>
      </select>
      <div className="navbar__spacer" />
      <div className="navbar__actions">
        <button className="navbar__icon" onClick={toggleNotifications}>🔔</button>
        <span className="navbar__name">{user?.name}</span>
        <button className="navbar__btn" onClick={handleLogout}>Logout</button>
      </div>
      {showNotifications && <NotificationCenter onClose={toggleNotifications} />}
    </header>
  );
};

export default Navbar;
