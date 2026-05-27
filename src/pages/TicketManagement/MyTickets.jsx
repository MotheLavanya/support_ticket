import React from 'react';
import './MyTickets.css';

// Placeholder component for ticket list
const MyTickets = () => {
  const dummyTickets = [
    { id: 1, subject: 'Login issue', status: 'Open' },
    { id: 2, subject: 'Payment failed', status: 'Pending' },
    { id: 3, subject: 'Bug report', status: 'In Progress' },
  ];

  return (
    <section className="my-tickets">
      <h1 className="my-tickets__title">My Tickets</h1>
      <ul className="my-tickets__list">
        {dummyTickets.map((ticket) => (
          <li key={ticket.id} className="my-tickets__item">
            <span className="my-tickets__subject">{ticket.subject}</span>
            <span className="my-tickets__status">{ticket.status}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default MyTickets;
