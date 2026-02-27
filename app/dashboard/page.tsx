'use client';

import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card } from '@/components/ui/card';
import { Activity, ShieldAlert, FileCheck, Target, TrendingUp, AlertTriangle } from 'lucide-react';

const data = [
  { name: 'Mon', count: 45, risk: 12 },
  { name: 'Tue', count: 52, risk: 15 },
  { name: 'Wed', count: 38, risk: 10 },
  { name: 'Thu', count: 65, risk: 25 },
  { name: 'Fri', count: 48, risk: 20 },
  { name: 'Sat', count: 20, risk: 5 },
  { name: 'Sun', count: 15, risk: 3 },
];

export default function Dashboard() {
  return (
    <div className="p-8 lg:p-12 max-w-7xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Dashboard Overview</h1>
          <p className="text-gray-400 mt-2">Real-time fraud surveillance metrics.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-lg text-sm font-semibold">
          <Activity className="w-4 h-4 animate-pulse" />
          System Operational
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Scanned" value="1,492" icon={FileCheck} trend="+12%" color="text-blue-400" />
        <StatCard title="Fraud Flagged" value="128" icon={ShieldAlert} trend="+5%" color="text-red-400" />
        <StatCard title="AI Accuracy" value="99.2%" icon={Target} trend="+0.4%" color="text-emerald-400" />
        <StatCard title="Active Scans" value="24" icon={TrendingUp} trend="+8%" color="text-purple-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Column */}
        <Card className="lg:col-span-2 p-8 glass overflow-hidden">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-bold">Fraud Detection Trends</h3>
            <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff08" />
                <XAxis dataKey="name" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#09090b', border: '1px solid #27272a', borderRadius: '12px' }}
                  itemStyle={{ color: '#3b82f6' }}
                />
                <Area type="monotone" dataKey="count" stroke="#3b82f6" fillOpacity={1} fill="url(#colorCount)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Sidebar Cards */}
        <div className="space-y-6">
          <Card className="p-6 glass bg-red-500/5 border-red-500/10">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-2 bg-red-500/20 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-red-400" />
              </div>
              <h4 className="font-bold text-lg">Alert Center</h4>
            </div>
            <p className="text-sm text-gray-400 mb-4">3 High-risk resumes detected in the last hour requiring immediate review.</p>
            <button className="w-full py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg text-sm font-bold transition-colors">
              View Alerts
            </button>
          </Card>

          <Card className="p-6 glass overflow-hidden relative group cursor-pointer">
             <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Target className="w-24 h-24" />
             </div>
             <h4 className="font-bold mb-2">Model Version</h4>
             <p className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">TITAN-4</p>
             <p className="text-xs text-gray-500 mt-4 leading-relaxed">System updated 2 hours ago with new semantic fraud detection patterns.</p>
          </Card>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, trend, color }: any) {
  return (
    <Card className="p-6 glass border-white/5 hover:border-blue-500/20 transition-all group overflow-hidden relative">
      <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:scale-110 transition-transform">
        <Icon size={120} />
      </div>
      <div className="flex items-center gap-4 mb-4">
        <div className={`p-2 bg-white/5 rounded-lg ${color}`}>
          <Icon className="w-5 h-5" />
        </div>
        <span className="text-sm font-medium text-gray-400">{title}</span>
      </div>
      <div className="flex items-end justify-between">
        <h3 className="text-3xl font-bold">{value}</h3>
        <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">
          {trend}
        </span>
      </div>
    </Card>
  );
}
