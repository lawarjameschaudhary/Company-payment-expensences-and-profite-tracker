import React, { useEffect, useState } from 'react';
import ExpensePieChart from '../Components/ExpensePieChart';
import IncomeExpenseLineChart from '../Components/IncomeExpenseLineChart';
import IncomeVsExpenses from './IncomeVsExpenses';
import MonthlyBreakdown from '../Components/MonthlyBreakdown';
import IncomeByStream from '../Components/IncomeByStream';

const Dashboard = () => {
  const [reports, setReports] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState('');
  const [activeTab, setActiveTab] = useState('Overview'); // Track the active tab

  useEffect(() => {
    fetch('http://localhost:3000/reports')
      .then((res) => res.json())
      .then((data) => {
        console.log('Fetched data:', data);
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

  const tabs = ['Overview', 'Income vs Expense', 'Monthly Breakdown', 'Stream Comparison'];

  return (
    <div className="p-10 min-h-[80vh] flex flex-col">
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
      <div className="flex gap-4 mb-6 border-b">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 -mb-[1px] ${
              activeTab === tab
                ? 'border-b-2 border-primary text-primary font-medium'
                : 'text-gray-600 border-transparent'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Overview Section */}
      {activeTab === 'Overview' && (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            {[
              { label: 'Total Income', value: income, icon: '$' },
              { label: 'Total Expenses', value: expense, icon: '📈' },
              { label: 'Profit', value: profit, icon: '👤' },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded border border-secondaryBorder p-4 flex items-center gap-4 shadow-sm"
              >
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
             <IncomeByStream expense={reports} />
            <IncomeExpenseLineChart data={reports} />
          </div>
        </>
      )}

      {/* Income vs Expense Tab */}
      {activeTab === 'Income vs Expense' && (
  <div className="bg-white">
    <IncomeVsExpenses data={reports} />
  </div>
)}


      {/* Other Tabs Placeholder */}
      {activeTab === 'Monthly Breakdown' && (
  <div className="text-gray-500 text-center mt-10">
    <MonthlyBreakdown data={reports} />
  </div>
)}


      {activeTab === 'Stream Comparison' && (
        <div className="text-gray-500 text-center mt-10">Stream Comparison coming soon...</div>
      )}
    </div>
  );
};

export default Dashboard;
