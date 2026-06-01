import React, { useEffect, useState, useRef } from 'react';
import '../styles/NotificationCenter.css';
import { getNotifications } from '../services/api';

const NotificationCenter = ({ onClose }) => {
  const [notifications, setNotifications] = useState([]);
  const containerRef = useRef(null);

  useEffect(() => {
    const fetch = async () => {
      const data = await getNotifications();
      setNotifications(data);
    };
    fetch();
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      // Check if the click target is outside the notification center container
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        // Prevent closing if we clicked the bell icon buttons themselves (to let the toggle logic handle it)
        const isBellIcon = event.target.closest('.navbar__icon') || event.target.closest('.navbar__mobile-buttons button');
        if (!isBellIcon) {
          onClose();
        }
      }
    };

    // Attach click listener to document
    document.addEventListener('click', handleOutsideClick, true);
    return () => {
      document.removeEventListener('click', handleOutsideClick, true);
    };
  }, [onClose]);

  return (
    <div ref={containerRef} className="notification-center">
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
