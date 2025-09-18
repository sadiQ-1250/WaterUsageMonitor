import React from 'react';
import '../styles/AlertsContent.css';

const NotificationCard = ({ title, message, time, unread, onResolve }) => (
  <div className={`notification-card ${unread ? 'unread' : 'read'}`}>
    <h4>{title}</h4>
    <p>{message}</p>
    <span className="timestamp">{time}</span>
    {unread && (
      <button className="resolve-btn" onClick={onResolve}>
        Mark as Resolved
      </button>
    )}
  </div>
);

export default NotificationCard;
