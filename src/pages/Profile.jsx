import React, { useContext, useState } from 'react';
import './Profile.css';
import AuthContext from '../context/AuthContext.jsx';
import ThemeContext from '../context/ThemeContext.jsx';


const Profile = () => {
  const { user } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert('Profile preferences updated!');
    }, 400);
  };

  return (
    <section className="profile-page">
      <div className="profile-header">
        <h1 className="profile-title">My Profile</h1>
        <p className="profile-subtitle">Manage your account information, notification alerts, and theme preferences.</p>
      </div>

      <div className="profile-layout">
        {/* Info Card */}
        <div className="profile-card info-card">
          <div className="avatar-placeholder">
            {user?.name ? user.name.split(' ').map(n => n[0]).join('') : 'U'}
          </div>
          <h2>{user?.name}</h2>
          <span className="user-role-badge">{user?.role?.toUpperCase()}</span>
          <div className="info-details">
            <div className="info-detail-item">
              <span className="detail-label">User ID</span>
              <span className="detail-value">#{user?.id}</span>
            </div>
            <div className="info-detail-item">
              <span className="detail-label">Account Status</span>
              <span className="detail-value active">● Active</span>
            </div>
          </div>
        </div>

        {/* Preferences Form */}
        <div className="profile-card preferences-card">
          <h2>Account Settings & Preferences</h2>
          <form onSubmit={handleSave}>
            <div className="preference-group">
              <h3>Display Settings</h3>
              <div className="preference-item">
                <div className="preference-info">
                  <span className="preference-label">Dark Theme Mode</span>
                  <span className="preference-desc">Switch between dark and light layout colors.</span>
                </div>
                <button type="button" className="pref-toggle-btn" onClick={toggleTheme}>
                  {theme === 'dark' ? '🌙 Dark Mode' : '☀️ Light Mode'}
                </button>
              </div>
            </div>

            <div className="preference-group">
              <h3>Notification Settings</h3>
              <div className="preference-item">
                <div className="preference-info">
                  <span className="preference-label">Email Alerts</span>
                  <span className="preference-desc">Receive real‑time email updates when your tickets change.</span>
                </div>
                <input
                  type="checkbox"
                  className="pref-checkbox"
                  checked={emailAlerts}
                  onChange={(e) => setEmailAlerts(e.target.checked)}
                />
              </div>

              <div className="preference-item">
                <div className="preference-info">
                  <span className="preference-label">Browser Notifications</span>
                  <span className="preference-desc">Get system notification badges on the dashboard header.</span>
                </div>
                <input
                  type="checkbox"
                  className="pref-checkbox"
                  checked={pushNotifications}
                  onChange={(e) => setPushNotifications(e.target.checked)}
                />
              </div>
            </div>

            <button type="submit" className="save-preferences-btn" disabled={loading}>
              {loading ? 'Saving Settings...' : 'Save Preferences'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Profile;
