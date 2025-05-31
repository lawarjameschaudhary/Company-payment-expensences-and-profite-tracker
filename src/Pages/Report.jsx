// Report.jsx
import React, { useEffect, useState } from 'react';
import { DollarSign, Package, BarChart2 } from 'lucide-react';
import ExpensePieChart from '../Components/ExpensePieChart';

const formatCurrency = (num) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "NPR",
    maximumFractionDigits: 0,
  }).format(num);
};

const InfoCard = ({ title, value, subtitle, icon }) => (
  <div className="flex justify-between items-center border border-border p-6 rounded-md hover:shadow transition">
    <div>
      <p className="text-base text-gray-600">{title}</p>
      <p className="text-2xl font-semibold">{value}</p>
      {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
    </div>
    <div className="w-16 h-16 rounded-full bg-[#2A7CAA] flex items-center justify-center">
      <span className="text-white">
        {icon}
      </span>
    </div>
  </div>
);

const Report = () => {
  const [reports, setReports] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [view, setView] = useState("Monthly");

  useEffect(() => {
    fetch('http://localhost:3000/reports')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const sorted = [...data].sort((a, b) => new Date(a.month) - new Date(b.month));
          setReports(sorted);
          setSelectedMonth(sorted[sorted.length - 1].month);
        }
      })
      .catch((err) => console.error('Fetch error:', err));
  }, []);

  // Compute data for view
  let dataForView;
  if (view === "Monthly") {
    const report = reports.find(r => r.month === selectedMonth);
    dataForView = report || {};
  } else {
    const index = reports.findIndex(r => r.month === selectedMonth);
    const quarterReports = reports.slice(Math.max(0, index - 3), index + 1);

    const income = quarterReports.reduce((sum, r) => sum + (r.income || 0), 0);
    const expense = quarterReports.reduce((sum, r) => sum + (r.expense || 0), 0);
    const profit = quarterReports.reduce((sum, r) => sum + (r.profit || 0), 0);

    const combinedExpenses = {};
    quarterReports.forEach(r => {
      r.expenses?.forEach(({ name, value }) => {
        combinedExpenses[name] = (combinedExpenses[name] || 0) + value;
      });
    });
    const expenses = Object.entries(combinedExpenses).map(([name, value]) => ({ name, value }));

    dataForView = { income, expense, profit, expenses, growth: null };
  }

  if (!dataForView) {
    return <div className="p-6 text-lg text-gray-500">Loading report data...</div>;
  }

  const { income = 0, expense = 0, profit = 0, expenses = [], growth } = dataForView;
  const totalExpense = expenses.reduce((sum, e) => sum + e.value, 0);

  return (
    <div className="sm:p-8 w-full">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-semibold">Dashboard</h2>
      </div>

      <div className="bg-white border border-border rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row justify-between items-center gap-8 min-h-[70vh] shadow-md">
        {/* Info Cards */}
        <div className="flex flex-col gap-8 w-full lg:w-[55%]">
          <InfoCard
            title="Total Income"
            value={formatCurrency(income)}
            subtitle={view === "Monthly" && growth != null ? `${growth}% than last month` : null}
            icon={<DollarSign size={32} />}
          />
          <InfoCard
            title="Total Expenses"
            value={formatCurrency(expense)}
            icon={<Package size={32} />}
          />
          <InfoCard
            title="Net Profit"
            value={formatCurrency(profit)}
            icon={<BarChart2 size={32} />}
          />
        </div>

        {/* Pie Chart */}
        <ExpensePieChart
          expenses={expenses}
          total={totalExpense}
          view={view}
          setView={setView}
          title="Expenses"
        />
      </div>
    </div>
  );
};

export default Report;
