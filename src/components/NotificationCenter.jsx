import React, { useEffect, useState } from 'react';
import '../styles/NotificationCenter.css';
import { getNotifications } from '../services/api';

const NotificationCenter = ({ onClose }) => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const data = await getNotifications();
      setNotifications(data);
    };
    fetch();
  }, []);

  return (
    <div className="notification-center">
      <div className="notification-center__header">
        <h3>Notifications</h3>
        <button className="notification-center__close" onClick={onClose}>✖</button>
      </div>
      <ul className="notification-center__list">
        {notifications.map((n) => (
          <li key={n.id} className="notification-center__item">{n.message}</li>
        ))}
      </ul>
    </div>
  );
};

export default NotificationCenter;
