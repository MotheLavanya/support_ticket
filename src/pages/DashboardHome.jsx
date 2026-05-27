import React from 'react';
import Card from '../components/Card.jsx';
import './DashboardHome.css';

// Mock stats – in real app these would be fetched from an API
const stats = [
  { label: 'Open Tickets', value: 12, color: 'var(--color-primary)' },
  { label: 'Pending', value: 5, color: 'var(--color-warning)' },
  { label: 'In Progress', value: 7, color: 'var(--color-accent)' },
  { label: 'Resolved', value: 30, color: 'var(--color-success)' },
];

const DashboardHome = () => {
  return (
    <section className="dashboard-home">
      <h1 className="dashboard-home__title">Dashboard</h1>
      <div className="dashboard-home__cards">
        {stats.map((stat) => (
          <Card key={stat.label} title={stat.label} value={stat.value} accentColor={stat.color} />
        ))}
      </div>
      {/* Placeholder for recent activity / notifications */}
      <div className="dashboard-home__placeholder">
        <p>Recent activity and SLA alerts will appear here.</p>
      </div>
    </section>
  );
};

export default DashboardHome;
