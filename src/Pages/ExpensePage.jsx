import React, { useState, useEffect } from 'react';
import { Download } from 'lucide-react';
import ExpenseTable from '../Components/ExpenseTable';
import AddExpenseModal from '../Components/AddExpenseModal'; // ✅ Import modal

const ExpensesPage = () => {
  const [activeTab, setActiveTab] = useState('All Expenses');
  const [search, setSearch] = useState('');
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false); // ✅ Modal control

  useEffect(() => {
    const fetchExpenses = async () => {
      try {
        const res = await fetch('http://localhost:3000/reports');
        const data = await res.json();

        const allExpenses = data.flatMap((report) =>
          report.expenses.map((expense) => ({
            category: expense.name,
            title: expense.name,
            date: report.date,
            amount: expense.value,
            paymentMethod: 'N/A',
          }))
        );

        setExpenses(allExpenses);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch data:', err);
        setLoading(false);
      }
    };

    fetchExpenses();
  }, []);

  const tabs = ['All Expenses', ...new Set(expenses.map((e) => e.category))];

  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch = expense.title.toLowerCase().includes(search.toLowerCase());
    const matchesTab = activeTab === 'All Expenses' || expense.category === activeTab;
    return matchesSearch && matchesTab;
  });

  // ✅ Handle new expense addition
  const handleAddExpense = (newExpense) => {
    setExpenses((prev) => [...prev, newExpense]);
  };

  return (
    <div className="p-6 sm:p-8 lg:p-12 min-h-[80vh] flex flex-col text-base sm:text-lg">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold">Expenses</h1>
        <button
          className="bg-primary text-white px-4 py-2 rounded-md hover:bg-cyan-900"
          onClick={() => setIsModalOpen(true)} // ✅ Open modal
        >
          Add Expenses
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 rounded-md ${
              activeTab === tab ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700'
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div className="flex border border-border rounded-md overflow-hidden">
          <input
            type="text"
            placeholder="search............"
            className="px-4 py-2 outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="bg-primary text-white px-4 py-2 border border-primary">Search</button>
        </div>
        <button className="flex items-center gap-2 border border-primary text-primary px-4 py-2 rounded-md hover:bg-blue-50">
          Export <Download size={16} />
        </button>
      </div>

      {loading ? (
        <p>Loading expenses...</p>
      ) : (
        <ExpenseTable expenses={filteredExpenses} />
      )}

      {/* ✅ AddExpenseModal rendered at bottom */}
      <AddExpenseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAdd={handleAddExpense}
      />
    </div>
  );
};

export default ExpensesPage;
