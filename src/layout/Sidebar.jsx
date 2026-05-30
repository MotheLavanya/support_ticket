import React from 'react';
import './Sidebar.css';
import { NavLink } from 'react-router-dom';

// Define navigation items per role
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


const Sidebar = ({ role, isOpen, toggleSidebar }) => {
  const items = navItems[role] || [];
  return (
    <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
      <button className="sidebar__close" onClick={toggleSidebar}>✕</button>
      <nav className="sidebar__nav">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              isActive ? 'sidebar__link sidebar__link--active' : 'sidebar__link'
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
