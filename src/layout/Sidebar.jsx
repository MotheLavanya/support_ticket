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
  ],
  admin: [
    { to: '/', label: 'Dashboard' },
    { to: '/my-tickets', label: 'All Tickets' },
    { to: '/admin/users', label: 'User Management' },
    { to: '/admin/reports', label: 'Reports' },
  ],
  agent: [
    { to: '/', label: 'Dashboard' },
    { to: '/my-tickets', label: 'My Tickets' },
    { to: '/raise-ticket', label: 'Raise Ticket' },
  ],
  customer: [
    { to: '/', label: 'Dashboard' },
    { to: '/my-tickets', label: 'My Tickets' },
    { to: '/raise-ticket', label: 'Raise Ticket' },
  ],
};

const Sidebar = ({ role }) => {
  const items = navItems[role] || [];
  return (
    <aside className="sidebar">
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
