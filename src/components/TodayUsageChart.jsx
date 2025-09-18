import React from 'react';
import { Line } from 'react-chartjs-2';
import { todayUsageData } from '../utils/chartData';
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend
);

const TodayUsageChart = () => (
  <div className="card today-usage">
    <h3>TODAY'S USAGE</h3>
    <Line data={todayUsageData} />
  </div>
);

export default TodayUsageChart;
