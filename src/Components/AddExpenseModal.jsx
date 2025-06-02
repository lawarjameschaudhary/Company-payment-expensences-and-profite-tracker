// src/Components/AddExpenseModal.jsx
import React, { useState } from 'react';

const AddExpenseModal = ({ isOpen, onClose, onAdd }) => {
  const initialFormState = {
    title: '',
    category: '',
    stream: '',
    amount: '',
    paymentMethod: '',
    date: '',
    notes: '',
  };

  const [formData, setFormData] = useState(initialFormState);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.title || !formData.amount || !formData.date) {
      alert('Please fill in Title, Amount, and Date.');
      return;
    }

    try {
      // Step 1: Fetch reports
      const reportsRes = await fetch('http://localhost:3000/reports');
      const reports = await reportsRes.json();

      // Step 2: Match report by month and year
      const formDate = new Date(formData.date);
      const formMonth = formDate.getMonth(); // 0-11
      const formYear = formDate.getFullYear();

      const reportToUpdate = reports.find((report) => {
        const reportDate = new Date(report.date.replace(/-/g, '/'));
        return (
          reportDate.getMonth() === formMonth &&
          reportDate.getFullYear() === formYear
        );
      });

      if (!reportToUpdate) {
        alert('No matching monthly report found.');
        return;
      }

      // Step 3: Add expense to matched report
      const updatedExpenses = [
        ...reportToUpdate.expenses,
        {
          name: formData.title,
          value: parseFloat(formData.amount),
        },
      ];

      const patchRes = await fetch(`http://localhost:3000/reports/${reportToUpdate.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ expenses: updatedExpenses }),
      });

      if (!patchRes.ok) throw new Error('Failed to update report');

      const updatedReport = await patchRes.json();

      // Step 4: Notify parent and reset
      onAdd({
        ...formData,
        amount: parseFloat(formData.amount),
      });

      setFormData(initialFormState);
      onClose();
    } catch (err) {
      console.error(err);
      alert('There was an error adding the expense.');
    }
  };

  const handleClose = () => {
    setFormData(initialFormState);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 flex justify-center items-start pt-24"
      onClick={handleClose}
    >
      <div
        className="bg-white rounded-xl shadow-xl p-6 w-full max-w-2xl h-[80vh] flex flex-col justify-center relative border border-border"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          className="absolute top-3 right-4 text-red-500 text-xl font-bold hover:scale-110"
        >
          ×
        </button>

        {/* Heading */}
        <h2 className="text-3xl font-semibold mb-6">Add Expenses</h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {[
            { name: 'title', label: 'Title' },
            { name: 'category', label: 'Category' },
            { name: 'stream', label: 'Related Stream' },
            { name: 'amount', label: 'Amount', type: 'number' },
            { name: 'paymentMethod', label: 'Payment Method' },
            { name: 'date', label: 'Date', type: 'date' },
            { name: 'notes', label: 'Notes', type: 'textarea' },
          ].map(({ name, label, type = 'text' }) => (
            <fieldset
              key={name}
              className="border border-gray-800 rounded-xl px-4 pt-1 pb-2 relative"
            >
              <legend className="text-sm font-medium text-gray-800 px-1">
                {label}
              </legend>
              {type === 'textarea' ? (
                <textarea
                  name={name}
                  id={name}
                  value={formData[name]}
                  onChange={handleChange}
                  className="w-full outline-none text-sm pt-1 resize-none"
                  rows={3}
                />
              ) : (
                <input
                  type={type}
                  name={name}
                  id={name}
                  value={formData[name]}
                  onChange={handleChange}
                  className="w-full outline-none text-sm pt-1"
                />
              )}
            </fieldset>
          ))}

          <button
            type="submit"
            className="w-full bg-primary text-white py-2 rounded-md hover:bg-cyan-900"
          >
            Add Expenses
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddExpenseModal;
