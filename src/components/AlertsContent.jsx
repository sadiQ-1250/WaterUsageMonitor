import React, { useState } from 'react';
import ModalView from './ModalView';
import '../styles/AlertsContent.css';

const AlertsContent = () => {
  const [unreadAlerts, setUnreadAlerts] = useState([
    {
      id: 1,
      title: 'High Flow Rate',
      message: 'Pump #3 exceeded safe threshold.',
      time: '2 mins ago',
    },
    {
      id: 2,
      title: 'Sensor Offline',
      message: 'FlowMeter #7 is not responding.',
      time: '10 mins ago',
    },
  ]);

  const [resolvedAlerts, setResolvedAlerts] = useState([
    {
      id: 3,
      title: 'Pressure Drop',
      message: 'Zone B pressure fell below 2.0 bar.',
      time: 'Yesterday',
    },
    {
      id: 4,
      title: 'System Restart',
      message: 'Control unit rebooted successfully.',
      time: '2 days ago',
    },
  ]);

  const [selectedAlert, setSelectedAlert] = useState(null);
  const [selectedType, setSelectedType] = useState(null); // 'unread' or 'resolved'

  const openModal = (alert, type) => {
    setSelectedAlert(alert);
    setSelectedType(type);
  };

  const handleResolve = () => {
    if (selectedAlert) {
      setUnreadAlerts(prev => prev.filter(alert => alert.id !== selectedAlert.id));
      setResolvedAlerts(prev => [selectedAlert, ...prev]);
      setSelectedAlert(null);
    }
  };

  const handleUnresolve = () => {
    if (selectedAlert) {
      setResolvedAlerts(prev => prev.filter(alert => alert.id !== selectedAlert.id));
      setUnreadAlerts(prev => [selectedAlert, ...prev]);
      setSelectedAlert(null);
    }
  };

  return (
    <div className="admin-section">
      <h3>🚨 Alerts Center</h3>

      <div className="alerts-section">
        <h4>🔔 Unread Notifications</h4>
        <div className="alerts-list">
          {unreadAlerts.length === 0 ? (
            <p className="empty-msg">All alerts resolved ✅</p>
          ) : (
            unreadAlerts.map(alert => (
              <div
                key={alert.id}
                className="notification-card unread"
                onClick={() => openModal(alert, 'unread')}
              >
                <h4>{alert.title}</h4>
                <p>{alert.message}</p>
                <span className="timestamp">{alert.time}</span>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="alerts-section">
        <h4>📜 Older Notifications</h4>
        <div className="alerts-list">
          {resolvedAlerts.map(alert => (
            <div
              key={alert.id}
              className="notification-card read"
              onClick={() => openModal(alert, 'resolved')}
            >
              <h4>{alert.title}</h4>
              <p>{alert.message}</p>
              <span className="timestamp">{alert.time}</span>
            </div>
          ))}
        </div>
      </div>

      {selectedAlert && (
        <ModalView title="Alert Details" onClose={() => setSelectedAlert(null)}>
          <h4>{selectedAlert.title}</h4>
          <p>{selectedAlert.message}</p>
          <span className="timestamp">{selectedAlert.time}</span>
          <div className="card-actions">
            {selectedType === 'unread' ? (
              <button className="resolve-btn" onClick={handleResolve}>
                Mark as Reviewed
              </button>
            ) : (
              <button className="unresolve-btn" onClick={handleUnresolve}>
                Mark as Unreviewed
              </button>
            )}
          </div>
        </ModalView>
      )}
    </div>
  );
};

export default AlertsContent;
