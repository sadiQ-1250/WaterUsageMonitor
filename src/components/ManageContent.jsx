import React from 'react';
import ManageCard from './ManageCard';
import '../styles/ManageContent.css';

const ManageContent = () => (
  <div className="admin-section">
    <h3>🧑‍💼 Manage Panel</h3>
    <div className="manage-grid">
      <ManageCard
        title="Users"
        icon="👥"
        description="View, add, or edit user accounts and roles."
      />
      <ManageCard
        title="Zones"
        icon="📍"
        description="Configure operational zones and boundaries."
      />
      <ManageCard
        title="Sensors"
        icon="🧪"
        description="Monitor and calibrate sensor devices."
      />
      <ManageCard
        title="Logs"
        icon="📜"
        description="Access system logs and activity history."
      />
    </div>
  </div>
);

export default ManageContent;
