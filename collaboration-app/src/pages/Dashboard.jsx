import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FeatureCard = ({ title, description, to, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    className="glass-card p-6 hover:border-primary-500/30 transition-all group cursor-pointer h-full flex flex-col"
  >
    <Link to={to} className="flex-1 flex flex-col">
      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">{title}</h3>
      <p className="text-gray-400 mb-6 flex-1">{description}</p>
      <div className="flex items-center text-primary-400 font-medium group-hover:translate-x-1 transition-transform">
        Launch Tool <ArrowRight size={16} className="ml-2" />
      </div>
    </Link>
  </motion.div>
);

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl"
      >
        <h1 className="text-4xl font-bold text-white mb-4">Cross-Functional Collaboration</h1>
        <p className="text-xl text-gray-400">
          Empower your teams with interactive prototypes that communicate ideas better than static presentations.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
        <FeatureCard
          title="Finance Scenario Planner"
          description="Test capacity models and visualize budget impacts in real-time. Perfect for Operations and Finance alignment."
          to="/finance"
          delay={0.1}
        />
        <FeatureCard
          title="Marketing Attribution Model"
          description="Prioritize feature development based on actual user behavior and acquisition channels. Bridge the gap between Marketing and Product."
          to="/marketing"
          delay={0.2}
        />
      </div>
    </div>
  );
}
