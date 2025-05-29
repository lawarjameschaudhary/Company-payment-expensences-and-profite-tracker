// IncomeByStream.jsx
import React from "react";
import { PieChart, Pie, Cell } from "recharts";
import { ChevronDown } from "lucide-react";

const data = [
  { name: "Projects", value: 25000 }, 
  { name: "Product", value: 7500 }, 
  { name: "Training", value: 17500 }, 
];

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

export default function IncomeByStream() {
  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="bg-white rounded-2xl shadow p-6 w-full max-w-xl">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-xl">Income by Stream</h2>
          <p className="text-primary text-[35px] font-semibold leading-none mt-4">
            {total.toLocaleString()}
          </p>
        </div>
        <div className="flex items-center space-x-1 text-sm font-medium text-black cursor-pointer mt-2">
          <span>Quarterly</span>
          <ChevronDown size={16} />
        </div>
      </div>

      {/* Chart and Legend */}
      <div className="flex items-center justify-between mt-6">
        {/* Donut Chart */}
        <div className="pl-2">
          <PieChart width={200} height={200}>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={90}
              dataKey="value"
              labelLine={false}
              label={renderLabel}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index]} />
              ))}
            </Pie>
          </PieChart>
        </div>

        {/* Legend */}
        <div className="ml-4 space-y-5 text-sm font-medium">
          {data.map((item, index) => (
            <div key={index} className="flex items-center space-x-2">
              <span
                className="w-3 h-3 rounded-full inline-block"
                style={{ backgroundColor: LEGEND_COLORS[index] }}
              />
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
