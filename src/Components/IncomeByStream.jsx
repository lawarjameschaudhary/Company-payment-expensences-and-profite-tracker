import React, { useState, useEffect } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const COLORS = ["#A155B9", "#FFA5CB", "#7987FF"];
const LEGEND_COLORS = ["#7B7BFF", "#FFA1C1", "#D79BFF"];

const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) / 2;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="#fff"
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={13}
      fontWeight={500}
    >
      {(percent * 100).toFixed(0)}%
    </text>
  );
};

export default function IncomeByStream({ reports, selectedMonth, onMonthChange }) {
  const [streamData, setStreamData] = useState([]);

  useEffect(() => {
    const report = reports.find((r) => r.month === selectedMonth);
    setStreamData(report?.streams || []);
  }, [reports, selectedMonth]);

  const total = streamData.reduce((sum, s) => sum + s.value, 0);

  return (
    <div className="bg-white rounded-md border border-border p-4 sm:p-6 w-full max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-6">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold">Income by Stream</h2>
          <p className="text-primary text-2xl sm:text-4xl font-bold leading-none mt-3 sm:mt-4">
            {total.toLocaleString()}
          </p>
        </div>

        {/* Dropdown */}
        <div className="relative mt-1 sm:mt-0">
          <select
            value={selectedMonth}
            onChange={(e) => onMonthChange(e.target.value)}
            className="appearance-none bg-transparent font-medium text-black pr-6 text-sm sm:text-base cursor-pointer"
          >
            {reports.map((r, idx) => (
              <option key={idx} value={r.month}>
                {r.month}
              </option>
            ))}
          </select>
          <span className="absolute right-1 top-1/2 -translate-y-1/2 text-xs pointer-events-none">
            ⌄
          </span>
        </div>
      </div>

      {/* Content */}
      {streamData.length === 0 ? (
        <p className="text-sm text-gray-500 text-center mt-6">
          No income stream data for this month.
        </p>
      ) : (
        <div className="flex flex-col lg:flex-row mt-6 gap-6 items-center">
          {/* Pie Chart */}
          <div className="flex-1 min-h-[220px]">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={streamData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={90}
                  dataKey="value"
                  labelLine={false}
                  label={renderLabel}
                >
                  {streamData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend (Aligned side-by-side) */}
          <div className="flex-1 space-y-4 text-sm sm:text-base font-medium">
            {streamData.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <span
                  className="w-3 h-3 rounded-full inline-block"
                  style={{ backgroundColor: LEGEND_COLORS[index % LEGEND_COLORS.length] }}
                />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
