import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Target, Zap, Users, MousePointer, ArrowUpRight } from 'lucide-react';

const channels = [
  { name: 'Organic Search', users: 4500, conversion: 2.5, revenue: 12500, color: '#0ea5e9', topFeatures: ['Advanced Analytics', 'API Access'] },
  { name: 'Paid Social', users: 3200, conversion: 1.8, revenue: 8500, color: '#8b5cf6', topFeatures: ['Mobile App', 'Social Sharing'] },
  { name: 'Referral', users: 1800, conversion: 4.2, revenue: 15000, color: '#10b981', topFeatures: ['Team Collaboration', 'Custom Roles'] },
  { name: 'Direct', users: 2100, conversion: 3.1, revenue: 9800, color: '#f59e0b', topFeatures: ['SSO Integration', 'Audit Logs'] },
];

const allFeatures = [
  { name: 'Team Collaboration', impact: 95, category: 'Productivity', description: 'Real-time multiplayer editing and commenting.' },
  { name: 'Advanced Analytics', impact: 88, category: 'Data', description: 'Customizable dashboards and export capabilities.' },
  { name: 'Mobile App', impact: 82, category: 'Platform', description: 'Native iOS and Android applications.' },
  { name: 'API Access', impact: 75, category: 'Developer', description: 'Full programmatic access to all resources.' },
  { name: 'Social Sharing', impact: 65, category: 'Growth', description: 'One-click sharing to major social platforms.' },
  { name: 'Custom Roles', impact: 60, category: 'Enterprise', description: 'Granular permission settings for large teams.' },
  { name: 'SSO Integration', impact: 55, category: 'Enterprise', description: 'SAML/OIDC support for identity providers.' },
];

export default function MarketingAttribution() {
  const [selectedChannel, setSelectedChannel] = useState(null);

  // Filter features based on selected channel
  const prioritizedFeatures = selectedChannel
    ? allFeatures.map(f => ({
        ...f,
        relevance: selectedChannel.topFeatures.includes(f.name) ? 100 : f.impact * 0.5 // Boost relevant features
      })).sort((a, b) => b.relevance - a.relevance)
    : allFeatures.map(f => ({ ...f, relevance: f.impact }));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Marketing Attribution & Product Impact</h1>
          <p className="text-gray-400">Analyze acquisition channels to prioritize product roadmap.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Attribution Charts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 lg:col-span-2"
        >
          <h3 className="text-xl font-bold text-white mb-6">Channel Performance</h3>
          <div className="h-[300px] w-full mb-8">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={channels} onClick={(data) => setSelectedChannel(data?.activePayload?.[0]?.payload || null)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" axisLine={false} tickLine={false} />
                <YAxis stroke="#94a3b8" axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                  itemStyle={{ color: '#f8fafc' }}
                />
                <Bar dataKey="users" name="Active Users" radius={[4, 4, 0, 0]} cursor="pointer">
                  {channels.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.color}
                      opacity={selectedChannel && selectedChannel.name !== entry.name ? 0.3 : 1}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {channels.map((channel) => (
              <div
                key={channel.name}
                onClick={() => setSelectedChannel(selectedChannel?.name === channel.name ? null : channel)}
                className={`p-4 rounded-lg border cursor-pointer transition-all ${selectedChannel?.name === channel.name ? 'bg-white/10 border-primary-500' : 'bg-white/5 border-transparent hover:bg-white/10'}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: channel.color }} />
                  <ArrowUpRight size={16} className="text-gray-500" />
                </div>
                <p className="text-sm text-gray-400">{channel.name}</p>
                <p className="text-lg font-bold text-white">{channel.conversion}% Conv.</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Feature Priority List */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6 flex flex-col h-full"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white">Feature Priority</h3>
            {selectedChannel && (
              <span className="text-xs px-2 py-1 rounded-full bg-primary-500/20 text-primary-400 border border-primary-500/50">
                Filtered by {selectedChannel.name}
              </span>
            )}
          </div>

          <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
            <AnimatePresence>
              {prioritizedFeatures.map((feature, index) => (
                <motion.div
                  key={feature.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  className="p-4 rounded-lg bg-white/5 border border-white/5 hover:border-white/10 group"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-white group-hover:text-primary-400 transition-colors">{feature.name}</h4>
                    <div className="flex items-center space-x-1">
                      <Zap size={14} className={feature.relevance > 80 ? 'text-yellow-400' : 'text-gray-600'} />
                      <span className="text-xs font-mono text-gray-400">{Math.round(feature.relevance)}</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mb-3">{feature.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs px-2 py-0.5 rounded bg-white/5 text-gray-500">{feature.category}</span>
                    {selectedChannel && selectedChannel.topFeatures.includes(feature.name) && (
                      <span className="text-xs text-green-400 flex items-center">
                        <Target size={12} className="mr-1" /> Top Request
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
