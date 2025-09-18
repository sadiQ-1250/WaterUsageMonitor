import React from 'react';
import '../styles/DataTable.css';

const DataTable = ({ data }) => {
  return (
    <div className="data-table">
      <h4>📊 Fetched Data</h4>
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
  );
};

export default DataTable;
