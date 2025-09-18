// src/utils/chartData.js

export const todayUsageData = {
  labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
  datasets: [
    {
      label: 'Water Usage (m³)',
      data: [0,5, 12, 18, 25, 30, 35, 40],
      borderColor: '#3b82f6',
      backgroundColor: 'rgba(59, 130, 246, 0.2)',
      tension: 0.4,
      fill: true,
    },
  ],
};

export const weeklyUsageData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  datasets: [
    {
      label: 'Week 1',
      data: [200, 120, 180, 150, 170, 100, 80],
      backgroundColor: '#1e3a8a',
    },
    {
      label: 'Week 2',
      data: [130, 110, 190, 160, 180,120, 190],
      backgroundColor: '#f97316',
    },
  ],
};
