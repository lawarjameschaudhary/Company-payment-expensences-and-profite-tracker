import React, { useEffect, useState } from 'react';
import ExpensePieChart from '../Components/ExpensePieChart';
import IncomeExpenseLineChart from '../Components/IncomeExpenseLineChart';
import IncomeVsExpenses from '../Components/IncomeVsExpenses';
import MonthlyBreakdown from '../Components/MonthlyBreakdown';
import IncomeByStream from '../Components/IncomeByStream';

const Dashboard = () => {
  const [reports, setReports] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState('');
  const [activeTab, setActiveTab] = useState('Overview');

  useEffect(() => {
    fetch('http://localhost:3000/reports')
      .then((res) => res.json())
      .then((data) => {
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
  if (!selectedReport)
    return (
      <div className="p-6 sm:p-10 text-center text-gray-600 text-lg">
        No report data available.
      </div>
    );

  const { income, expense, profit } = selectedReport;
  const tabs = ['Overview', 'Income vs Expense', 'Monthly Breakdown', 'Stream Comparison'];

  return (
    <div className="p-8 sm:p-8 lg:p-12 min-h-[80vh] flex flex-col text-base sm:text-lg">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold">Your Report</h1>
        <div className="flex flex-wrap gap-3">
          <select
            className="border rounded px-4 py-2 text-base sm:text-lg focus:outline-none focus:ring focus:border-primary"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          >
            {reports.map((r) => (
              <option key={r.month} value={r.month}>
                {r.month}
              </option>
            ))}
          </select>
          <button className="bg-primary text-white px-5 py-2 text-base sm:text-lg rounded hover:bg-opacity-90 transition">
            Export ↓
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-4 sm:gap-6 mb-8 border-b text-base sm:text-lg">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 sm:px-5 transition whitespace-nowrap ${
              activeTab === tab
                ? 'border-b-2 border-primary text-primary font-medium'
                : 'text-gray-600 border-transparent'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Overview */}
      {activeTab === 'Overview' && (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {[
              { label: 'Total Income', value: income, icon: '$' },
              { label: 'Total Expenses', value: expense, icon: '📈' },
              { label: 'Profit', value: profit, icon: '👤' },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white rounded border border-secondaryBorder p-5 flex items-center gap-5 shadow-md"
              >
                <div className="bg-primary text-white w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center rounded-full text-2xl sm:text-3xl">
                  {item.icon}
                </div>
                <div>
                  <p className="text-sm sm:text-base text-gray-500">{item.label}</p>
                  <p className="text-xl sm:text-2xl font-bold">{item.value?.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <IncomeByStream
              reports={reports}
              selectedMonth={selectedMonth}
              onMonthChange={setSelectedMonth}
            />
            <IncomeExpenseLineChart data={reports} />
          </div>
        </>
      )}

      {/* Income vs Expense */}
      {activeTab === 'Income vs Expense' && (
        <div className="bg-white mt-8">
          <IncomeVsExpenses data={reports} />
        </div>
      )}

      {/* Monthly Breakdown */}
      {activeTab === 'Monthly Breakdown' && (
        <div className="mt-12">
          <MonthlyBreakdown data={reports} />
        </div>
      )}

      {/* Stream Comparison */}
      {activeTab === 'Stream Comparison' && (
        <div className="text-gray-500 text-center mt-12 w-[80vh] max-w-5xl">
          <IncomeByStream
            reports={reports}
            selectedMonth={selectedMonth}
            onMonthChange={setSelectedMonth}
          />
        </div>
      )}
    </div>
  );
};

export default Dashboard;
