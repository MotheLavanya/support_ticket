import React, { useEffect, useState, useContext } from 'react';
import './MyTickets.css';
import { getTickets } from '../../services/api';
import AuthContext from '../../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

const MyTickets = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const role = user?.role || 'customer';
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        setLoading(true);
        const data = await getTickets();
        setTickets(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTickets();
  }, [user]);

  // Filter based on user role
  const getRoleFilteredTickets = () => {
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

  const roleFiltered = getRoleFilteredTickets();

  // Search and status filter
  const filteredTickets = roleFiltered.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) || 
                          t.creator.toLowerCase().includes(search.toLowerCase()) ||
                          t.assignee.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || 
                          (statusFilter === 'resolved' && ['Resolved', 'Closed'].includes(t.status)) ||
                          t.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const getPageTitle = () => {
    if (['superadmin', 'admin'].includes(role)) return 'All Support Tickets';
    if (role === 'agent') return 'My Work Queue';
    return 'My Tickets History';
  };

  return (
    <section className="my-tickets">
      <div className="my-tickets__header">
        <h1 className="my-tickets__title">{getPageTitle()}</h1>
        <p className="my-tickets__subtitle">View and search through your tickets.</p>
      </div>

      <div className="my-tickets__controls">
        <input
          type="text"
          placeholder="Search tickets by title, customer, or assignee..."
          className="tickets-search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="status-tabs">
          {['all', 'open', 'pending', 'in progress', 'resolved'].map(tab => (
            <button
              key={tab}
              className={`status-tab-btn ${statusFilter === tab ? 'active' : ''}`}
              onClick={() => setStatusFilter(tab)}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="loading-tickets">Loading tickets list...</div>
      ) : filteredTickets.length === 0 ? (
        <div className="empty-tickets">No tickets match your filters.</div>
      ) : (
        <div className="tickets-grid-view">
          {filteredTickets.map(ticket => (
            <div key={ticket.id} className="ticket-list-item" onClick={() => navigate(`/ticket/${ticket.id}`)}>
              <div className="ticket-list-item__left">
                <span className="ticket-id-tag">#{ticket.id}</span>
                <span className={`priority-badge priority--${ticket.priority.toLowerCase()}`}>
                  {ticket.priority}
                </span>
                <h3 className="ticket-subject">{ticket.title}</h3>
                <div className="ticket-meta-row">
                  <span>Customer: <strong>{ticket.creator}</strong></span>
                  <span>Assignee: <strong>{ticket.assignee}</strong></span>
                  <span>Submitted: <strong>{ticket.createdAt}</strong></span>
                </div>
              </div>
              <div className="ticket-list-item__right">
                <span className={`status-badge status--${ticket.status.toLowerCase().replace(' ', '-')}`}>
                  {ticket.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

    </section>
  );
}
export default MyTickets;


