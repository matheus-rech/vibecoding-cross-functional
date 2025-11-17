import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { DollarSign, Users, Server, TrendingUp, AlertCircle } from 'lucide-react';

const SliderControl = ({ label, value, onChange, min, max, step, prefix = '', suffix = '' }) => (
  <div className="mb-6">
    <div className="flex justify-between mb-2">
      <label className="text-gray-300 font-medium">{label}</label>
      <span className="text-primary-400 font-bold">{prefix}{value}{suffix}</span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="w-full h-2 bg-dark-bg rounded-lg appearance-none cursor-pointer accent-primary-500"
    />
  </div>
);

const StatCard = ({ icon: Icon, label, value, trend, color = "primary" }) => (
  <div className="glass-card p-4 flex items-center space-x-4">
    <div className={`p-3 rounded-lg bg-${color}-500/20 text-${color}-400`}>
      <Icon size={24} />
    </div>
    <div>
      <p className="text-gray-400 text-sm">{label}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
      {trend && <p className={`text-xs ${trend > 0 ? 'text-green-400' : 'text-red-400'}`}>{trend > 0 ? '+' : ''}{trend}% vs last scenario</p>}
    </div>
  </div>
);

export default function FinanceScenario() {
  const [headcount, setHeadcount] = useState(50);
  const [serverScale, setServerScale] = useState(2);
  const [marketingBudget, setMarketingBudget] = useState(50); // in thousands

  // Calculate projections based on inputs
  const data = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    let currentHeadcount = headcount;

    return months.map((month, index) => {
      // Growth logic
      currentHeadcount += Math.floor(headcount * 0.05); // 5% monthly growth base

      const salaryCost = currentHeadcount * 8000; // $8k avg monthly cost
      const infraCost = serverScale * 5000 * (1 + index * 0.1); // Scaling infra cost
      const marketingCost = marketingBudget * 1000;

      const totalOpEx = salaryCost + infraCost + marketingCost;

      // Revenue model: Marketing drives users, users drive revenue
      const newUsers = (marketingBudget * 1000) / 50; // $50 CAC
      const activeUsers = newUsers * (index + 1) * 2; // Cumulative growth
      const revenue = activeUsers * 15; // $15 ARPU

      return {
        name: month,
        revenue: Math.round(revenue),
        opex: Math.round(totalOpEx),
        profit: Math.round(revenue - totalOpEx),
        headcount: currentHeadcount
      };
    });
  }, [headcount, serverScale, marketingBudget]);

  const totalRevenue = data.reduce((acc, curr) => acc + curr.revenue, 0);
  const totalOpEx = data.reduce((acc, curr) => acc + curr.opex, 0);
  const netMargin = ((totalRevenue - totalOpEx) / totalRevenue * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Financial Scenario Planner</h1>
          <p className="text-gray-400">Adjust operational variables to forecast budget impact.</p>
        </div>
        <div className="flex space-x-2">
          <button className="btn-primary">Save Scenario</button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard icon={DollarSign} label="Proj. Annual Revenue" value={`$${(totalRevenue / 1000000).toFixed(1)}M`} trend={12} />
        <StatCard icon={TrendingUp} label="Proj. Annual OpEx" value={`$${(totalOpEx / 1000000).toFixed(1)}M`} trend={-5} color="secondary" />
        <StatCard icon={Users} label="Year-End Headcount" value={data[11].headcount} trend={8} />
        <StatCard icon={AlertCircle} label="Net Margin" value={`${netMargin}%`} trend={2.5} color={Number(netMargin) > 0 ? 'green' : 'red'} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls Panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6 lg:col-span-1"
        >
          <h3 className="text-xl font-bold text-white mb-6 flex items-center">
            <span className="w-1 h-6 bg-primary-500 rounded-full mr-3"></span>
            Variables
          </h3>

          <SliderControl
            label="Starting Headcount"
            value={headcount}
            onChange={setHeadcount}
            min={10}
            max={200}
            step={5}
            suffix=" employees"
          />

          <SliderControl
            label="Infrastructure Scale"
            value={serverScale}
            onChange={setServerScale}
            min={1}
            max={10}
            step={0.5}
            prefix="x"
          />

          <SliderControl
            label="Monthly Marketing Budget"
            value={marketingBudget}
            onChange={setMarketingBudget}
            min={10}
            max={500}
            step={10}
            prefix="$"
            suffix="k"
          />

          <div className="mt-8 p-4 bg-white/5 rounded-lg border border-white/10">
            <h4 className="text-sm font-bold text-gray-300 mb-2">AI Insight</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Increasing marketing spend by $50k could improve net margin by 3% due to high LTV/CAC ratio, assuming infrastructure scales linearly.
            </p>
          </div>
        </motion.div>

        {/* Charts Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6 lg:col-span-2 flex flex-col"
        >
          <h3 className="text-xl font-bold text-white mb-6">Budget vs Revenue Projection</h3>
          <div className="flex-1 min-h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorOpex" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" axisLine={false} tickLine={false} tickFormatter={(value) => `$${value/1000}k`} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                  itemStyle={{ color: '#f8fafc' }}
                  formatter={(value) => [`$${value.toLocaleString()}`, '']}
                />
                <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                <Area type="monotone" dataKey="opex" name="OpEx" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorOpex)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
