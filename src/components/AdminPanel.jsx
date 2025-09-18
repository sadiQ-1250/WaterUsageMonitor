import React, { useState } from 'react';
import '../styles/AdminPanel.css';
import Navbar from './Navbar';
import Dashboard from './Dashboard';
import ManageContent from './ManageContent';
import AlertsContent from './AlertsContent';
import AdminQueries from './AdminQueries';
import ProfilePanel from './ProfilePanel'; 
import WidgetPanel from './WidgetPanel';// 👈 new import

const AdminPanel = () => {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'manage':
        return <ManageContent />;
      case 'alerts':
        return <AlertsContent />;
      case 'queries':
        return <AdminQueries />;
      case 'profile':
        return <ProfilePanel />; 
      case 'Widget' : 
        return <WidgetPanel />;// 👈 new section
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="admin-panel-wrapper">
      <Navbar activeSection={activeSection} onNavigate={setActiveSection} />
      <div className="admin-content-area">
        {renderSection()}
      </div>
    </div>
  );
};

export default AdminPanel;
