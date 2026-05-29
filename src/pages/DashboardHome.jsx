import React, { useContext, useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import Card from '../components/Card.jsx';
import './DashboardHome.css';
import AuthContext from '../context/AuthContext.jsx';
import { getTickets } from '../services/api';

const adminLinks = [
  { to: '/admin/users', label: 'User Management' },
  { to: '/admin/reports', label: 'Reports' },
];

const DashboardHome = () => {
  const { user } = useContext(AuthContext);
  const role = user?.role || 'customer';
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        setLoading(true);
        const data = await getTickets();
        setTickets(data);
      } catch (error) {
        console.error('Failed to fetch tickets:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTickets();
  }, [user]);

  // Filter tickets based on role
  const getFilteredTickets = () => {
    if (['superadmin', 'admin'].includes(role)) {
      return tickets;
    }
    if (role === 'agent') {
      return tickets.filter(t => t.assigneeId === user?.id);
    }
    if (role === 'customer') {
      return tickets.filter(t => t.creatorId === user?.id);
    }
    return [];
  };

  const filteredTickets = getFilteredTickets();

  // Dynamic KPI Stats calculation based on filtered tickets
  const getStats = () => {
    const open = filteredTickets.filter(t => t.status === 'Open').length;
    const pending = filteredTickets.filter(t => t.status === 'Pending').length;
    const inProgress = filteredTickets.filter(t => t.status === 'In Progress').length;
    const resolved = filteredTickets.filter(t => ['Resolved', 'Closed'].includes(t.status)).length;

    return [
      { label: 'Open Tickets', value: open, color: 'var(--color-primary)' },
      { label: 'Pending', value: pending, color: 'var(--color-warning)' },
      { label: 'In Progress', value: inProgress, color: 'var(--color-accent)' },
      { label: 'Resolved', value: resolved, color: 'var(--color-success)' },
    ];
  };

  const stats = getStats();

  const getRightPanelTitle = () => {
    if (['superadmin', 'admin'].includes(role)) return 'All System Tickets';
    if (role === 'agent') return 'Assigned to Me';
    return 'My Support Tickets';
  };

  return (
    <section className="dashboard-home">
      <div className="dashboard-header">
        <h1 className="dashboard-home__title">Dashboard Overview</h1>
        <div className="user-welcome">
          Welcome back, <span className="user-welcome__name">{user?.name}</span> 
          <span className="user-welcome__role-badge">{role.toUpperCase()}</span>
        </div>
      </div>

      <div className="dashboard-layout">
        {/* Left Side: Stats and Actions */}
        <div className="dashboard-left">
          <div className="dashboard-home__cards">
            {stats.map((stat) => (
              <Card key={stat.label} title={stat.label} value={stat.value} accentColor={stat.color} />
            ))}
          </div>

          {/* Quick Actions Panel */}
          <div className="dashboard-left__actions">
            {['superadmin', 'admin'].includes(role) && (
              <div className="dashboard-home__admin-panel">
                <h2>Admin Tools</h2>
                <ul className="admin-links">
                  {adminLinks.map((link) => (
                    <li key={link.to}>
                      <NavLink to={link.to} className="admin-link">
                        {link.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {role === 'customer' && (
              <div className="dashboard-customer-actions">
                <h2>Need Assistance?</h2>
                <p>Submit a new ticket and our support team will assist you shortly.</p>
                <NavLink to="/raise-ticket" className="raise-ticket-btn">
                  ➕ Raise New Ticket
                </NavLink>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Role-based Tickets Information */}
        <div className="dashboard-right">
          <div className="ticket-feed">
            <h2 className="ticket-feed__title">{getRightPanelTitle()}</h2>
            {loading ? (
              <div className="loading-spinner">Loading tickets...</div>
            ) : filteredTickets.length === 0 ? (
              <div className="no-tickets">No tickets found.</div>
            ) : (
              <div className="ticket-feed__list">
                {filteredTickets.map((ticket) => (
                  <div key={ticket.id} className="ticket-card">
                    <div className="ticket-card__header">
                      <span className="ticket-card__id">#{ticket.id}</span>
                      <span className={`ticket-card__priority priority--${ticket.priority.toLowerCase()}`}>
                        {ticket.priority}
                      </span>
                    </div>
                    <h3 className="ticket-card__title">{ticket.title}</h3>
                    <div className="ticket-card__meta">
                      <span className="ticket-card__creator">By: {ticket.creator}</span>
                      <span className="ticket-card__date">{ticket.createdAt}</span>
                    </div>
                    <div className="ticket-card__footer">
                      <span className="ticket-card__assignee">Assignee: {ticket.assignee}</span>
                      <span className={`ticket-card__status status--${ticket.status.toLowerCase().replace(' ', '-')}`}>
                        {ticket.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardHome;

