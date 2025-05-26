import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home,
  Plus,
  Layers,
  TrendingUp,
  BarChart2,
  User,
  LogOut,
  X,
} from 'lucide-react';

const SideBar = ({ isOpen, onClose }) => {
  return (
    <div
      className={`fixed md:static z-40 top-0 left-0 h-screen px-10 py-16 bg-white border-r border-sidebarBoarder p-6 transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
    >
      {/* Close button on mobile */}
      <div className="md:hidden flex justify-end mb-4">
        <button onClick={onClose}>
          <X size={24} />
        </button>
      </div>

      {/* Navigation Items */}
      <nav className="flex flex-col justify-between h-full">
        <div className="flex flex-col gap-10 text-md">
          {/* Logo */}
          <div className="text-primary font-semibold text-2xl">
            <NavLink to="/" onClick={onClose}>Lumino Technology</NavLink>
          </div>

          <NavItem to="/dashboard" icon={<Home size={20} />} label="Dashboard" onClick={onClose} />

          {/* Expenses Section */}
          <div className="flex flex-col gap-4">
            <NavItem to="/expenses" icon={<Home size={20} />} label="Expenses" onClick={onClose} />
            <NavItem to="/add-expense" icon={<Plus size={20} />} label="Add Expenses" onClick={onClose} />
            <NavItem to="/expense-category" icon={<Layers size={20} />} label="Category" onClick={onClose} />
          </div>

          {/* Income Section */}
          <div className="flex flex-col gap-4">
            <NavItem to="/income" icon={<Home size={20} />} label="Income" onClick={onClose} />
            <NavItem to="/add-income" icon={<Plus size={20} />} label="Add Income" onClick={onClose} />
            <NavItem to="/income-category" icon={<Layers size={20} />} label="Category" onClick={onClose} />
          </div>

          <NavItem to="/forecast" icon={<TrendingUp size={20} />} label="Forecast" onClick={onClose} />
          <NavItem to="/report" icon={<BarChart2 size={20} />} label="Report" onClick={onClose} />
          <NavItem to="/account" icon={<User size={20} />} label="Account" onClick={onClose} />
        </div>

        <div className="pt-6 border-t border-gray-200 mt-10">
          <NavItem to="/logout" icon={<LogOut size={20} />} label="Log out" onClick={onClose} />
        </div>
      </nav>
    </div>
  );
};

const NavItem = ({ to, icon, label, onClick }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 text-gray-800 px-3 py-2 rounded transition ${
          isActive ? 'bg-hovering text-white' : 'hover:bg-hovering hover:text-white'
        }`
      }
      onClick={onClick}
    >
      {icon}
      <span className="text-sm">{label}</span>
    </NavLink>
  );
};

export default SideBar;
