import React, { useState } from 'react';
import '../styles/OperationPanel.css';
import OperatorNavbar from '../components/OperatorNavbar';
import Dashboard from '../components/Dashboard';
import AlertsContent from './AlertsContent';
import SuggestionForm from './SuggestionForm';
import OperationQueries from './OperationQueries';
import OperatorProfile from '../components/OperatorProfile';

const OperatorDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderTab = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'alerts': return <AlertsContent />;
      case 'suggestions': return <OperationQueries />;
      case 'profile': return <OperatorProfile />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="operator-panel-wrapper">
      <OperatorNavbar activeTab={activeTab} onNavigate={setActiveTab} />
      <div className="operator-content-area">
        {renderTab()}
      </div>
    </div>
  );
};

export default OperatorDashboard;
