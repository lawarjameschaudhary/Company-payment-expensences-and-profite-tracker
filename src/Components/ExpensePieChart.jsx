import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

const COLORS = ['#7B9EFF', '#FF84B7', '#B07CFF', '#FFB4B4'];

const ExpensePieChart = ({
  expenses,
  title = "Expenses",
  viewOptions = ["Quarterly", "Monthly"],
  defaultOption = "Quarterly"
}) => {
  if (!expenses || expenses.length === 0) {
    return (
      <div className="w-full border border-border p-4 text-center text-gray-500">
        No expense data available.
      </div>
    );
  }

  const total = expenses.reduce((acc, item) => acc + item.value, 0);
  const renderLabel = ({ percent }) => `${(percent * 100).toFixed(0)}%`;

  return (
    <div className="w-full flex flex-col gap-4 border border-border p-4 rounded">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="font-medium text-gray-600">{title}</h3>
        <div className="relative w-fit">
          <select
            className="border border-primary text-primary text-sm font-medium rounded-md px-4 py-2 pr-10 focus:outline-none focus:ring-1 focus:ring-blue-400 appearance-none bg-white"
            defaultValue={defaultOption}
          >
            {viewOptions.map((option, i) => (
              <option value={option} key={i}>{option}</option>
            ))}
          </select>
          <div className="pointer-events-none absolute right-3 top-1/2 transform -translate-y-1/2 text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
              <path d="M7 10l5 5 5-5z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Chart & Legend */}
      <div className="p-4 rounded-sm h-[50vh] flex flex-col sm:flex-row">
        {/* Pie Chart */}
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

        {/* Legend */}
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
  );
};

export default ExpensePieChart;
