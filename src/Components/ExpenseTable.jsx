import React from 'react';

const categoryColors = {
  Marketing: 'bg-yellow-100 text-yellow-700',
  Rent: 'bg-red-200 text-red-800',
  Utilities: 'bg-green-200 text-green-800',
};

const ExpenseTable = ({ expenses = [] }) => {
  return (
    <div className="border border-border p-5  rounded-lg overflow-x-auto">
      <table className="w-full  text-left text-md">
        <thead className="border-b">
          <tr>
            <th className="px-4 py-5">Category</th>
            <th className="px-4 py-5">Title</th>
            <th className="px-4 py-5">Date</th>
            <th className="px-4 py-5">Amount</th>
            <th className="px-4 py-5">Payment Method</th>
            <th className="px-4 py-5">Action</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense, index) => (
            <tr key={index} className="border-b border-border hover:bg-gray-50">
              <td className="px-4 py-2">
                <span
                  className={`text-md font-light px-2 py-1 rounded ${categoryColors[expense.category] || 'bg-gray-200'}`}
                >
                  {expense.category}
                </span>
              </td>
              <td className="px-4 py-4 font-light">{expense.title}</td>
              <td className="px-4 py-4 font-light">{expense.date}</td>
              <td className="px-4 py-4 font-light">Rs {expense.amount.toLocaleString()}</td>
              <td className="px-4 py-4 font-light">{expense.paymentMethod}</td>
              <td className="px-4 py-4 font-light">⋯</td>
            </tr>
          ))}
          {expenses.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center text-gray-500 py-4">
                No expenses found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ExpenseTable;
