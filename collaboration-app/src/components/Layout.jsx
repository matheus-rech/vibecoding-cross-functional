import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, PieChart, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const SidebarItem = ({ icon: Icon, label, to, active }) => (
  <Link to={to}>
    <div className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${active ? 'bg-primary-500/20 text-primary-400 border-r-2 border-primary-500' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </div>
  </Link>
);

export default function Layout({ children }) {
  const location = useLocation();

  return (
    <div className="flex h-screen bg-dark-bg text-white overflow-hidden font-sans">
      {/* Sidebar */}
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="w-64 bg-dark-card border-r border-white/5 flex flex-col"
      >
        <div className="p-6 flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center shadow-lg shadow-primary-500/20">
            <TrendingUp size={18} className="text-white" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Nexus</span>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-6">
          <SidebarItem icon={LayoutDashboard} label="Dashboard" to="/" active={location.pathname === '/'} />
          <SidebarItem icon={PieChart} label="Finance Planner" to="/finance" active={location.pathname === '/finance'} />
          <SidebarItem icon={TrendingUp} label="Marketing Attribution" to="/marketing" active={location.pathname === '/marketing'} />
        </nav>

        <div className="p-4 border-t border-white/5">
          <div className="flex items-center space-x-3 px-4 py-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-gray-700 to-gray-600 border border-white/10" />
            <div className="flex flex-col">
              <span className="text-sm font-medium text-white">Alex Chen</span>
              <span className="text-xs text-gray-500">Director</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/10 via-transparent to-secondary-900/10 pointer-events-none" />
        <main className="p-8 relative z-10 max-w-7xl mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
