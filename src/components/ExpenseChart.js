import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

function ExpenseChart({ expenses }) {
  const categories = ['Food','Transport','Shopping','Other'];
  const data = categories.map(cat => 
    expenses.filter(e => e.category === cat).reduce((sum, e) => sum + e.amount, 0)
  );

  const chartData = {
    labels: categories,
    datasets: [{
      data,
      backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#8BC34A']
    }]
  };

  return <Pie data={chartData} />;
}

export default ExpenseChart;
