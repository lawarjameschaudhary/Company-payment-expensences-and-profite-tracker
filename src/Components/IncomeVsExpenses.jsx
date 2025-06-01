import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const IncomeVsExpenses = ({ data }) => {
  return (
    <div className="w-[90vh] bg-white p-4 rounded-md border border-border">
      {/* Header */}
      <div className="flex justify-between items-center  mb-2">
        <h4 className="font-semibold text-lg">Income vs Expense Detailed Report</h4>
        <div className="relative w-fit">
          <select className="border border-primary rounded-md px-4 py-2 pr-10 text-sm text-primary appearance-none bg-white focus:outline-none focus:ring-1 focus:ring-blue-400">
            <option>Quarterly</option>
            <option>Monthly</option>
          </select>
          <div className="pointer-events-none absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7 10l5 5 5-5z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid vertical={false} stroke="#f2f2f2" />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12 }}
          />
          <YAxis
            domain={[50000, 200000]}
            tickFormatter={(v) => `${Math.round(v / 1000)}k`}
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12 }}
          />
          <Tooltip formatter={(v) => `$${v.toLocaleString()}`} />
          <Line type="monotone" dataKey="income" stroke="#5B8FF9" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="expense" stroke="#A389F4" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="profit" stroke="#F7668B" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>

      {/* Inline Legend */}
      <div className="flex items-center gap-6 text-sm text-gray-700 mt-3 px-2">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: '#5B8FF9' }} />
          Income
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: '#A389F4' }} />
          Expenses
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: '#F7668B' }} />
          Profit
        </div>
      </div>
    </div>
  );
};

export default IncomeVsExpenses;
