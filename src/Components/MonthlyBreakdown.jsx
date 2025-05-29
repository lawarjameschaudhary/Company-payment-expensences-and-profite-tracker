import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const COLORS = {
  Projects: "#A155B9",
  Products: "#FFA5CB",
  Training: "#7987FF" 
};

export default function MonthlyBreakdown({ data = [] }) {
  const formattedData = data.map(item => ({
    month: item.month,
    Projects: item.income,
    Products: item.expense,
    Training: item.profit
  }));

  return (
    <div className="w-full max-w-2xl">
      <ResponsiveContainer width="100%" height={360}>
        <BarChart
          data={formattedData}
          barGap={12}
          barCategoryGap="25%"
          margin={{ top: 30, right: 20, left: 0, bottom: 40 }}
        >
          <CartesianGrid strokeDasharray="0 0" vertical={false} stroke="#f2f2f2" />
          <XAxis dataKey="month" tick={{ fontSize: 14 }} />
          <YAxis
            tickFormatter={(value) => `${value / 1000}k`}
            tick={{ fontSize: 14 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            formatter={(value) => `$${new Intl.NumberFormat().format(value)}`}
            contentStyle={{ display: "none" }} // Hide tooltip completely
          />
          <Bar dataKey="Projects" fill={COLORS.Projects} radius={[4, 4, 0, 0]} barSize={20} />
          <Bar dataKey="Products" fill={COLORS.Products} radius={[4, 4, 0, 0]} barSize={20} />
          <Bar dataKey="Training" fill={COLORS.Training} radius={[4, 4, 0, 0]} barSize={20} />
        </BarChart>
      </ResponsiveContainer>

      {/* Custom Legend Below Chart */}
      <div className="flex justify-center gap-6 mt-4 text-sm font-medium text-gray-800">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS.Projects }}></span>
          Projects
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS.Products }}></span>
          Products
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS.Training }}></span>
          Training
        </div>
      </div>
    </div>
  );
}
