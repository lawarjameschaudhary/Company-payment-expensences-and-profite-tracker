import React, { useEffect, useState } from 'react';
import ExpensePieChart from '../Components/ExpensePieChart';

const formatCurrency = (num) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "NPR",
    maximumFractionDigits: 0,
  }).format(num);
};

const InfoCard = ({ title, value, subtitle, icon }) => (
  <div className="flex justify-between items-center border border-border p-4 rounded-sm hover:shadow transition">
    <div>
      <p className="text-sm text-gray-600">{title}</p>
      <p className="text-xl font-semibold">{value}</p>
      {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
    </div>
    <div className="w-14 h-14 rounded-full bg-[#2A7CAA] flex items-center justify-center">
      {icon}
    </div>
  </div>
);

const Report = () => {
  const [reports, setReports] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3000/reports')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setReports(data);
          setSelectedMonth(data[data.length - 1].month); // default to latest month
        } else {
          console.error('Invalid report data:', data);
        }
      })
      .catch((err) => console.error('Failed to fetch data:', err));
  }, []);

  const reportData = reports.find((r) => r.month === selectedMonth);

  if (!reportData) {
    return <div className="p-4 text-gray-500">Loading report data or none available...</div>;
  }

  const { income, expense, profit, growth, expenses } = reportData;

  return (
    <div className="sm:p-6 w-full">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl sm:text-2xl font-semibold">Dashboard</h2>
        <select 
          className="border px-2 rounded text-sm"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        >
          {reports.map((report) => (
            <option key={report.month} value={report.month}>
              {report.month}
            </option>
          ))}
        </select>
      </div>

      {/* Report Section */}
      <div className="bg-white border border-border rounded-lg p-4 sm:p-6 flex flex-col lg:flex-row justify-between items-center gap-6 min-h-[70vh] shadow-sm">
        {/* Info Cards */}
        <div className="flex flex-col gap-6 lg:gap-9 w-full lg:w-1/2">
          <InfoCard
            title="Total Income"
            value={formatCurrency(income)}
            subtitle={`+${growth}% than last month`}
            icon={<span className="text-white text-2xl">$</span>}
          />
          <InfoCard
            title="Total Expenses"
            value={formatCurrency(expense)}
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="36" height="36" fill="white">
                <path d="M21 16.5V7.5c0-.56-.31-1.07-.8-1.34l-7.5-4.33a1.5 1.5 0 0 0-1.4 0l-7.5 4.33c-.49.28-.8.79-.8 1.34v9c0 .56.31 1.07.8 1.34l7.5 4.33c.21.12.45.18.7.18s.49-.06.7-.18l7.5-4.33c.49-.28.8-.79.8-1.34ZM12 3.15 19.5 7.5 12 11.85 4.5 7.5 12 3.15Zm-7.5 6.06 6.5 3.75v7.48l-6.5-3.75V9.21Zm8.5 11.23v-7.48l6.5-3.75v7.48l-6.5 3.75Z" />
              </svg>
            }
          />
          <InfoCard
            title="Net Profit"
            value={formatCurrency(profit)}
            icon={
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="36" height="36" fill="white">
                <path d="M21 16.5V7.5c0-.56-.31-1.07-.8-1.34l-7.5-4.33a1.5 1.5 0 0 0-1.4 0l-7.5 4.33c-.49.28-.8.79-.8 1.34v9c0 .56.31 1.07.8 1.34l7.5 4.33c.21.12.45.18.7.18s.49-.06.7-.18l7.5-4.33c.49-.28.8-.79.8-1.34ZM12 3.15 19.5 7.5 12 11.85 4.5 7.5 12 3.15Zm-7.5 6.06 6.5 3.75v7.48l-6.5-3.75V9.21Zm8.5 11.23v-7.48l6.5-3.75v7.48l-6.5 3.75Z" />
              </svg>
            }
          />
        </div>

        {/* Chart */}
        <ExpensePieChart expenses={expenses} />
      </div>
    </div>
  );
};

export default Report;
