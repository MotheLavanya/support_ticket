import React, { useEffect, useState } from 'react';
import './Reports.css';
import { getReports } from '../../services/api';

const Reports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        setLoading(true);
        const data = await getReports();
        setReports(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);

  return (
    <section className="admin-page reports">
      <div className="admin-header">
        <h1 className="admin-title">System Analytics & Reports</h1>
        <p className="admin-subtitle">Monitor ticket volumes, response times, and customer satisfaction metrics.</p>
      </div>

      {loading ? (
        <div className="loading">Generating analytics reports...</div>
      ) : (
        <div className="reports-layout">
          {/* Row 1: KPI Stats */}
          <div className="reports-kpi-grid">
            <div className="report-card kpi">
              <span className="kpi-value">14m</span>
              <span className="kpi-label">Avg. Initial Response</span>
              <span className="kpi-trend trend--up">↓ 2.5m (faster)</span>
            </div>
            <div className="report-card kpi">
              <span className="kpi-value">98.4%</span>
              <span className="kpi-label">SLA Compliance</span>
              <span className="kpi-trend trend--up">↑ 0.6%</span>
            </div>
            <div className="report-card kpi">
              <span className="kpi-value">4.8 / 5.0</span>
              <span className="kpi-label">CSAT Satisfaction Score</span>
              <span className="kpi-trend trend--up">★ Excellent</span>
            </div>
          </div>

          {/* Row 2: Charts and Detailed Tables */}
          <div className="reports-grid">
            {/* Chart Card */}
            <div className="report-card chart-card">
              <h2>Ticket Status Distribution</h2>
              <p className="chart-desc">Real-time status breakdown across all queues.</p>
              
              <div className="css-chart">
                <div className="chart-bar-group">
                  <div className="chart-bar-label">
                    <span>Resolved</span>
                    <span className="chart-bar-val">12</span>
                  </div>
                  <div className="chart-bar-track">
                    <div className="chart-bar-fill fill--success" style={{ width: '60%' }}></div>
                  </div>
                </div>

                <div className="chart-bar-group">
                  <div className="chart-bar-label">
                    <span>Open</span>
                    <span className="chart-bar-val">5</span>
                  </div>
                  <div className="chart-bar-track">
                    <div className="chart-bar-fill fill--primary" style={{ width: '25%' }}></div>
                  </div>
                </div>

                <div className="chart-bar-group">
                  <div className="chart-bar-label">
                    <span>In Progress</span>
                    <span className="chart-bar-val">3</span>
                  </div>
                  <div className="chart-bar-track">
                    <div className="chart-bar-fill fill--accent" style={{ width: '15%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* SLA Alert Log Card */}
            <div className="report-card log-card">
              <h2>SLA & Response Audits</h2>
              <div className="audit-list">
                <div className="audit-item success">
                  <div className="audit-marker"></div>
                  <div className="audit-info">
                    <h4>Ticket #103 resolved within limit</h4>
                    <span>Resolved in 3h 12m (SLA Limit: 24h)</span>
                  </div>
                </div>
                <div className="audit-item warning">
                  <div className="audit-marker"></div>
                  <div className="audit-info">
                    <h4>Ticket #102 near response limit</h4>
                    <span>Pending initial response (Remaining: 45m)</span>
                  </div>
                </div>
                <div className="audit-item success">
                  <div className="audit-marker"></div>
                  <div className="audit-info">
                    <h4>Ticket #101 answered within SLA</h4>
                    <span>Responded in 12m (SLA Limit: 1h)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Reports;

