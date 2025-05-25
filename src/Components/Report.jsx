import React, { useEffect, useState } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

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

const COLORS = ['#7B9EFF', '#FF84B7', '#B07CFF', '#FFB4B4'];

const Report = () => {
  const [reportData, setReportData] = useState(null);

  useEffect(() => {
    fetch('http://localhost:3000/report')
      .then((res) => res.json())
      .then((data) => setReportData(data))
      .catch((err) => console.error('Failed to fetch data:', err));
  }, []);

  if (!reportData) {
    return <div className="p-4">Loading...</div>;
  }

  const { income, expense, profit, growth, expenses } = reportData;
  const total = expenses.reduce((acc, item) => acc + item.value, 0);

  const renderLabel = ({ percent }) => `${(percent * 100).toFixed(0)}%`;

  return (
    <div className="p-4 sm:p-6 w-full">
      <h2 className="text-xl sm:text-2xl font-semibold mb-4">Dashboard</h2>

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
            icon={<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="36" height="36" fill="white"><path d="M21 16.5V7.5c0-.56-.31-1.07-.8-1.34l-7.5-4.33a1.5 1.5 0 0 0-1.4 0l-7.5 4.33c-.49.28-.8.79-.8 1.34v9c0 .56.31 1.07.8 1.34l7.5 4.33c.21.12.45.18.7.18s.49-.06.7-.18l7.5-4.33c.49-.28.8-.79.8-1.34ZM12 3.15 19.5 7.5 12 11.85 4.5 7.5 12 3.15Zm-7.5 6.06 6.5 3.75v7.48l-6.5-3.75V9.21Zm8.5 11.23v-7.48l6.5-3.75v7.48l-6.5 3.75Z" /></svg>}
          />

          <InfoCard
            title="Net Profit"
            value={formatCurrency(profit)}
            icon={<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="36" height="36" fill="white"><path d="M21 16.5V7.5c0-.56-.31-1.07-.8-1.34l-7.5-4.33a1.5 1.5 0 0 0-1.4 0l-7.5 4.33c-.49.28-.8.79-.8 1.34v9c0 .56.31 1.07.8 1.34l7.5 4.33c.21.12.45.18.7.18s.49-.06.7-.18l7.5-4.33c.49-.28.8-.79.8-1.34ZM12 3.15 19.5 7.5 12 11.85 4.5 7.5 12 3.15Zm-7.5 6.06 6.5 3.75v7.48l-6.5-3.75V9.21Zm8.5 11.23v-7.48l6.5-3.75v7.48l-6.5 3.75Z" /></svg>}
          />
        </div>

        {/* Chart */}
        <div className="w-full lg:w-1/2 flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <h3 className="font-medium text-gray-600">Expenses</h3>
            <div className="relative w-fit">
              <select
                className="border border-primary text-primary text-sm font-medium rounded-md px-4 py-2 pr-10 focus:outline-none focus:ring-1 focus:ring-blue-400 appearance-none bg-white"
                defaultValue="Quarterly"
              >
                <option value="Quarterly">Quarterly</option>
                <option value="Monthly">Monthly</option>
              </select>
              <div className="pointer-events-none absolute right-3 top-1/2 transform -translate-y-1/2 text-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z" /></svg>
              </div>
            </div>
          </div>

          <div className="border border-border p-4 rounded-sm h-[50vh] flex flex-col sm:flex-row">
            <div className="w-full sm:w-2/3 h-64 sm:h-auto min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={expenses}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={2}
                    dataKey="value"
                    label={renderLabel}
                  >
                    {expenses.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="sm:pl-6 mt-4 sm:mt-0 flex flex-col justify-center items-start">
              <p className="text-2xl sm:text-3xl font-bold text-[#2A7CAA]">
                {total.toLocaleString()}
              </p>
              <ul className="mt-4 space-y-1 text-sm">
                {expenses.map((item, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full inline-block"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    {item.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Report;
