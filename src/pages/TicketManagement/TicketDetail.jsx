import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTicketById } from '../../services/api';
import './TicketDetail.css';

const TicketDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTicket = async () => {
      try {
        const data = await getTicketById(id);
        setTicket(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTicket();
  }, [id]);

  if (loading) return <div className="ticket-detail-loading">Loading ticket...</div>;
  if (!ticket) return <div className="ticket-detail-notfound">Ticket not found.</div>;

  // Destructure ticket with defaults for comprehensive layout
  const {
    id: ticketId,
    title,
    status = 'N/A',
    priority = 'N/A',
    category = 'N/A',
    type = 'N/A',
    source = 'N/A',
    createdAt,
    updatedAt,
    dueDate,
    description = '',
    technicalInfo = {},
    customer = {},
    assignment = {},
    attachments = [],
    comments = [], // conversation history
    activity = [],
    internalNotes = [],
    resolution = null,
  } = ticket;

  const { environment, application, module, browser, device, os, ipAddress, errorMessage } = technicalInfo;
  const { name, email, phone, company, department, location, history = {} } = customer;
  const { assignedTo, team, escalation, slaDue } = assignment;

  return (
    <section className="ticket-detail">
      <button className="back-btn" onClick={() => navigate(-1)}>&larr; Back</button>

      {/* Header */}
      <h2 className="ticket-detail__header">#{ticketId} – {title}</h2>

      {/* Meta Bar */}
      <div className="ticket-detail__meta">
        <span><strong>Status:</strong> {status}</span>
        <span><strong>Priority:</strong> {priority}</span>
        <span><strong>Category:</strong> {category}</span>
        <span><strong>Created:</strong> {createdAt}</span>
      </div>
      <hr className="divider" />

      <div className="ticket-detail__content">
        {/* LEFT COLUMN */}
        <div className="ticket-detail__left">
          {/* Ticket Information */}
          <section className="ticket-section">
            <h3>Ticket Information</h3>
            <table className="info-table">
              <tbody>
                <tr><th>Ticket ID</th><td>#{ticketId}</td></tr>
                <tr><th>Subject</th><td>{title}</td></tr>
                <tr><th>Status</th><td>{status}</td></tr>
                <tr><th>Priority</th><td>{priority}</td></tr>
                <tr><th>Category</th><td>{category}</td></tr>
                <tr><th>Type</th><td>{type}</td></tr>
                <tr><th>Source</th><td>{source}</td></tr>
                <tr><th>Created On</th><td>{createdAt}</td></tr>
                <tr><th>Last Updated</th><td>{updatedAt || createdAt}</td></tr>
                <tr><th>Due Date</th><td>{dueDate || 'N/A'}</td></tr>
              </tbody>
            </table>
          </section>

          {/* Issue Description */}
          <section className="ticket-section">
            <h3>Issue Description</h3>
            <p><strong>Subject:</strong> {title}</p>
            <p><strong>Detailed Description:</strong></p>
            <p>{description || 'No description provided.'}</p>
            {errorMessage && <p><strong>Error Message:</strong> {errorMessage}</p>}
          </section>

          {/* Technical Information */}
          {(environment || application) && (
            <section className="ticket-section">
              <h3>Technical Information</h3>
              <table className="info-table">
                <tbody>
                  {environment && <tr><th>Environment</th><td>{environment}</td></tr>}
                  {application && <tr><th>Application</th><td>{application}</td></tr>}
                  {module && <tr><th>Module</th><td>{module}</td></tr>}
                  {browser && <tr><th>Browser</th><td>{browser}</td></tr>}
                  {device && <tr><th>Device</th><td>{device}</td></tr>}
                  {os && <tr><th>OS</th><td>{os}</td></tr>}
                  {ipAddress && <tr><th>IP Address</th><td>{ipAddress}</td></tr>}
                </tbody>
              </table>
            </section>
          )}

          {/* Attachments */}
          <section className="ticket-section">
            <h3>Attachments</h3>
            {attachments.length > 0 ? (
              <table className="attachments-table">
                <thead>
                  <tr><th>File Name</th><th>Action</th></tr>
                </thead>
                <tbody>
                  {attachments.map((att, idx) => (
                    <tr key={idx}>
                      <td>{att.name}</td>
                      <td>
                        <button className="btn-link">View</button>
                        <button className="btn-link">Download</button>
                        <button className="btn-link">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p>No attachments.</p>
            )}
          </section>

          {/* Conversation */}
          <section className="ticket-section">
            <h3>Conversation</h3>
            {comments.length > 0 ? (
              comments.map((c, idx) => (
                <div key={idx} className="comment-item">
                  <p className="comment-author"><strong>{c.author}</strong> <span className="comment-date">{c.date}</span></p>
                  <p className="comment-body">{c.message}</p>
                </div>
              ))
            ) : (
              <p>No conversation yet.</p>
            )}
          </section>

          {/* Activity Timeline */}
          <section className="ticket-section">
            <h3>Activity Timeline</h3>
            {activity.length > 0 ? (
              <ul className="timeline-list">
                {activity.map((a, idx) => (
                  <li key={idx}>{a.time} – {a.action}</li>
                ))}
              </ul>
            ) : (
              <p>No activity recorded.</p>
            )}
          </section>

          {/* Internal Notes */}
          {internalNotes.length > 0 && (
            <section className="ticket-section">
              <h3>Internal Notes (Support Only)</h3>
              {internalNotes.map((note, idx) => (
                <p key={idx}>{note}</p>
              ))}
            </section>
          )}

          {/* Resolution */}
          {resolution && (
            <section className="ticket-section">
              <h3>Resolution</h3>
              <p><strong>Root Cause:</strong> {resolution.rootCause}</p>
              <p><strong>Resolution:</strong> {resolution.details}</p>
              <p><strong>Resolved By:</strong> {resolution.resolvedBy}</p>
              <p><strong>Resolved On:</strong> {resolution.resolvedOn}</p>
            </section>
          )}
        </div>

        {/* RIGHT COLUMN */}
        <div className="ticket-detail__right">
          {/* Customer Details */}
          <section className="ticket-section">
            <h3>Customer Details</h3>
            <table className="info-table">
              <tbody>
                <tr><th>Name</th><td>{name || 'N/A'}</td></tr>
                <tr><th>Email</th><td>{email || 'N/A'}</td></tr>
                <tr><th>Phone</th><td>{phone || 'N/A'}</td></tr>
                <tr><th>Company</th><td>{company || 'N/A'}</td></tr>
                <tr><th>Department</th><td>{department || 'N/A'}</td></tr>
                <tr><th>Location</th><td>{location || 'N/A'}</td></tr>
              </tbody>
            </table>
            <h4>Customer History</h4>
            <table className="info-table">
              <tbody>
                <tr><th>Total Tickets Raised</th><td>{history.totalTickets || '0'}</td></tr>
                <tr><th>Open Tickets</th><td>{history.openTickets || '0'}</td></tr>
                <tr><th>Closed Tickets</th><td>{history.closedTickets || '0'}</td></tr>
                <tr><th>Customer Since</th><td>{history.since || 'N/A'}</td></tr>
              </tbody>
            </table>
          </section>

          {/* Assignment Details */}
          <section className="ticket-section">
            <h3>Assignment Details</h3>
            <table className="info-table">
              <tbody>
                <tr><th>Assigned To</th><td>{assignedTo || 'N/A'}</td></tr>
                <tr><th>Support Team</th><td>{team || 'N/A'}</td></tr>
                <tr><th>Escalation Level</th><td>{escalation || 'N/A'}</td></tr>
                <tr><th>SLA Due</th><td>{slaDue || dueDate || 'N/A'}</td></tr>
              </tbody>
            </table>
          </section>

        </div>
      </div>
    </section>
  );
};

export default TicketDetail;
