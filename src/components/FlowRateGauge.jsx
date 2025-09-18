import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const flowRate = 150;
const maxFlow = 200;

const data = {
  labels: ['Flow', 'Remaining'],
  datasets: [
    {
      data: [flowRate, maxFlow - flowRate],
      backgroundColor: ['#3b82f6', '#e5e7eb'],
      borderWidth: 0,
    },
  ],
};

const options = {
  cutout: '70%',
  rotation: -90,
  circumference: 180,
  plugins: {
    legend: { display: false },
    tooltip: { enabled: false },
  },
};

const FlowRateGauge = () => (
  <div className="card flow-rate">
    <h3>FLOW RATE</h3>
    <div className="gauge-container">
      <Doughnut data={data} options={options} />
    </div>
    <p><strong>{flowRate}</strong> L/min</p>
  </div>
);

export default FlowRateGauge;
