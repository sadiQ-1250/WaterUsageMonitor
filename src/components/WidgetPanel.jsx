import React, { useState } from 'react';
import '../styles/WidgetPanel.css'; // ✅ rename CSS file too

const WidgetPanel = () => {
  const [zone, setZone] = useState('');
  const [sensor, setSensor] = useState('');
  const [period, setPeriod] = useState('');
  const [data, setData] = useState([]);

  const handleFetch = async () => {
    try {
      const response = await fetch(`/api/data?zone=${zone}&sensor=${sensor}&period=${period}`);
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  return (
    <div className="widget-panel">
      <h3>📊 Analyse the Data</h3>
      <div className="widget-form">
        <select value={zone} onChange={(e) => setZone(e.target.value)}>
          <option value="">Select Zone</option>
          <option value="North">North</option>
          <option value="South">South</option>
          <option value="East">East</option>
          <option value="West">West</option>
          <option value="All">All</option>
        </select>

        <select value={sensor} onChange={(e) => setSensor(e.target.value)}>
          <option value="">Select Sensor</option>
          <option value="Flow">Flow</option>
          <option value="Pressure">Pressure</option>
          <option value="pH">pH</option>
          <option value="All">All</option>
        </select>

        <select value={period} onChange={(e) => setPeriod(e.target.value)}>
          <option value="">Select Period</option>
          <option value="24h">Last 24 Hours</option>
          <option value="7d">Last 7 Days</option>
          <option value="30d">Last 30 Days</option>
          <option value="365d">Last Year</option>
        </select>

        <button onClick={handleFetch}>Fetch</button>
      </div>

      {data.length > 0 && (
        <div className="widget-table">
          <table>
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Zone</th>
                <th>Sensor</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              {data.map((row, index) => (
                <tr key={index}>
                  <td>{row.timestamp}</td>
                  <td>{row.zone}</td>
                  <td>{row.sensor}</td>
                  <td>{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default WidgetPanel;
