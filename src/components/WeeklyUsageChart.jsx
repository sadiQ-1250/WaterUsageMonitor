import React from 'react';
import { Bar } from 'react-chartjs-2';
import { weeklyUsageData } from '../utils/chartData';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
);

const options = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    y: {
      ticks: {
        font: {
          size: 12, // slightly larger
        },
      },
    },
    x: {
      ticks: {
        font: {
          size: 12,
        },
      },
    },
  },
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        font: {
          size: 12,
        },
      },
    },
    title: {
      display: false,
    },
  },
};

const WeeklyUsageChart = () => (
  <div className="card weekly-usage" style={{ height: '240px' }}>
    <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>WEEKLY USAGE</h3>
    <div style={{ height: '200px' }}>
      <Bar data={weeklyUsageData} options={options} />
    </div>
  </div>
);

export default WeeklyUsageChart;
