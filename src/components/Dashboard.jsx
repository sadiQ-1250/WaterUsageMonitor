import React from 'react';
import '../styles/Dashboard.css';
import FlowRateGauge from './FlowRateGauge';
import TodayUsageChart from './TodayUsageChart';
import WeeklyUsageChart from './WeeklyUsageChart';
import PressureCard from './PressureCard';
import TemperatureCard from './TemperatureCard';



const Dashboard = () => {
  return (
    <div className="dashboard-wrapper">
      

      <div className="dashboard-top">
        <FlowRateGauge />
        <TodayUsageChart />
        <div className="dashboard-right">
          <PressureCard />
          <TemperatureCard />
         
        </div>
      </div>

      <div className="dashboard-bottom">
        <WeeklyUsageChart />
        
      </div>
    </div>
  );
};

export default Dashboard;
