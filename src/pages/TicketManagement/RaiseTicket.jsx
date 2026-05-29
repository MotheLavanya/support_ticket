import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import './RaiseTicket.css';
import { createTicket } from '../../services/api';
import AuthContext from '../../context/AuthContext.jsx';

const RaiseTicket = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    setLoading(true);
    try {
      const newTicket = {
        title: title.trim(),
        description: description.trim(),
        priority,
        status: 'Open',
        assigneeId: null,
        assignee: 'Unassigned',
        creatorId: user?.id || 4,
        creator: user?.name || 'John Doe',
        createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      };

      await createTicket(newTicket);
      alert('Ticket successfully created!');
      navigate('/');
    } catch (err) {
      console.error(err);
      alert('Failed to submit ticket. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="raise-ticket">
      <div className="raise-ticket__header">
        <h1 className="raise-ticket__title">Submit Support Request</h1>
        <p className="raise-ticket__subtitle">Provide details about your issue and select a priority level.</p>
      </div>

      <form className="raise-ticket__form" onSubmit={handleSubmit}>
        <div className="raise-ticket__field">
          <label htmlFor="title">Issue Subject</label>
          <input
            id="title"
            type="text"
            placeholder="e.g. Cannot connect to database server"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            disabled={loading}
          />
        </div>

        <div className="raise-ticket__field">
          <label htmlFor="priority">Severity / Priority</label>
          <select
            id="priority"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            disabled={loading}
          >
            <option value="Low">Low - General Question / Minor Request</option>
            <option value="Medium">Medium - Standard Operational Issue</option>
            <option value="High">High - System Down / Blocker</option>
          </select>
        </div>

        <div className="raise-ticket__field">
          <label htmlFor="description">Detailed Description</label>
          <textarea
            id="description"
            rows={6}
            placeholder="Please detail steps to reproduce, error codes, and symptoms..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
            disabled={loading}
          />
        </div>

        <button type="submit" className="raise-ticket__btn" disabled={loading}>
          {loading ? 'Submitting request...' : 'Create Ticket'}
        </button>
      </form>
    </section>
  );
};

export default RaiseTicket;

