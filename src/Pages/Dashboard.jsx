import React, { useEffect, useState } from 'react';
import ExpensePieChart from '../Components/ExpensePieChart';
import IncomeExpenseLineChart from '../Components/IncomeExpenseLineChart';

const Dashboard = () => {
  const [reports, setReports] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState('');

  useEffect(() => {
    fetch('http://localhost:3000/reports')
      .then((res) => res.json())
      .then((data) => {
        console.log('Fetched data:', data); // Debug: Log fetched data
        if (Array.isArray(data) && data.length) {
          setReports(data);
          setSelectedMonth(data[data.length - 1].month);
        } else {
          console.error('No valid report data found:', data);
        }
      })
      .catch((err) => console.error('Failed to fetch report:', err));
  }, []);

  const selectedReport = reports.find((r) => r.month === selectedMonth);

  if (!selectedReport) return <div className="p-10">No report data available.</div>;

  const { income, expense, profit, growth, expenses } = selectedReport;

  return (
    <div className="p-10 min-h-[80vh] flex flex-col justify-center">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Your Report</h1>
        <div className="flex gap-2">
          <select
            className="border rounded px-3 py-1 text-sm"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          >
            {reports.map((r) => (
              <option key={r.month} value={r.month}>
                {r.month}
              </option>
            ))}
          </select>
          <button className="bg-primary text-white px-4 py-1 rounded text-sm">Export ↓</button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-6">
        {['Overview', 'Income vs Expense', 'Monthly Breakdown', 'Stream Comparison'].map((tab, i) => (
          <button
            key={i}
            className={`px-4 py-2 border-b-2 ${
              i === 0 ? 'border-primary text-primary font-medium' : 'border-transparent text-gray-600'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total Income', value: income, icon: '$' },
          { label: 'Total Expenses', value: expense, icon: '📈' },
          { label: 'Profit', value: profit, icon: '👤' }
        ].map((item, i) => (
          <div key={i} className="bg-white rounded border border-secondaryBorder p-4 flex items-center gap-4 shadow-sm">
            <div className="bg-primary text-white w-[64px] h-[64px] flex items-center justify-center rounded-full text-3xl">
              {item.icon}
            </div>
            <div>
              <p className="text-sm text-gray-500">{item.label}</p>
              <p className="text-xl font-bold">{item.value?.toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ExpensePieChart expenses={expenses} />
        <IncomeExpenseLineChart data={reports} />
      </div>
    </div>
  );
};

export default Dashboard;
