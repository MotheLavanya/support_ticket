import React, { useState } from 'react';
import './RaiseTicket.css';

// Simple placeholder form for raising a ticket
const RaiseTicket = () => {
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // For now just log the data – later connect to API
    console.log('New ticket:', { subject, description });
    // Reset fields
    setSubject('');
    setDescription('');
    alert('Ticket submitted (mock)');
  };

  return (
    <section className="raise-ticket">
      <h1 className="raise-ticket__title">Raise a Ticket</h1>
      <form className="raise-ticket__form" onSubmit={handleSubmit}>
        <div className="raise-ticket__field">
          <label htmlFor="subject">Subject</label>
          <input
            id="subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />
        </div>
        <div className="raise-ticket__field">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            rows={5}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="raise-ticket__btn">
          Submit Ticket
        </button>
      </form>
    </section>
  );
};

export default RaiseTicket;
