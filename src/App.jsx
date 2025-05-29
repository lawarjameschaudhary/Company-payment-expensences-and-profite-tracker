import React, { useState } from 'react';
import Home from './Pages/Home';
import { Route, Routes } from 'react-router-dom';
import SideBar from './Layouts/SideBar';
import Footer from './Layouts/Footer';
import { Menu } from 'lucide-react';
import Dashboard from './Pages/Dashboard';
import ReportSection from './Pages/ReportSection';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="font-primary relative md:flex">
      {/* Mobile Hamburger Icon */}
      <button
        className="md:hidden z-50 bg-gray-100 p-2 rounded shadow"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <Menu size={24} />
      </button>

      {/* Sidebar */}
      <SideBar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} className="" />

      {/* Main Content */}
      <div className="flex flex-col flex-grow">
        <main className="flex-grow px-4 py-6 bg-white">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path='/dashboard' element={<Dashboard />} />
            <Route path='/reportsection' element={<ReportSection />} /> 
          </Routes>
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;
