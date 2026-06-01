import React from 'react';
import './TicketModal.css';

/**
 * Modal component to display full details of a ticket.
 * Props:
 *   - ticket: ticket object containing fields like id, title, description, priority, status, creator, assignee, createdAt.
 *   - onClose: callback to close the modal.
 */
const TicketModal = ({ ticket, onClose }) => {
  if (!ticket) return null;

  const handleOverlayClick = (e) => {
    // Close when clicking outside the modal content
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="ticket-modal-overlay" onClick={handleOverlayClick}>
      <div className="ticket-modal">
        <button className="ticket-modal__close" onClick={onClose}>✖</button>
        <h2 className="ticket-modal__title">#{ticket.id} – {ticket.title}</h2>
        <div className="ticket-modal__meta">
          <span className="ticket-modal__field"><strong>Priority:</strong> {ticket.priority}</span>
          <span className="ticket-modal__field"><strong>Status:</strong> {ticket.status}</span>
          <span className="ticket-modal__field"><strong>Customer:</strong> {ticket.creator}</span>
          <span className="ticket-modal__field"><strong>Assignee:</strong> {ticket.assignee}</span>
          <span className="ticket-modal__field"><strong>Submitted:</strong> {ticket.createdAt}</span>
        </div>
        <hr className="ticket-modal__divider" />
        <div className="ticket-modal__description">
          <h3>Description</h3>
          <p>{ticket.description}</p>
        </div>
      </div>
    </div>
  );
};

export default TicketModal;
