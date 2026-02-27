'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { ShieldAlert, AlertTriangle, CheckCircle2, Download, Copy, ExternalLink, Mail, Phone, Calendar, Zap } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export default function AnalysisResult() {
  const score = 74;
  const risk = "HIGH";
  
  const pieData = [{ value: score }, { value: 100 - score }];
  const COLORS = risk === "HIGH" ? ['#ef4444', '#ffffff08'] : ['#3b82f6', '#ffffff08'];

  return (
    <div className="p-8 lg:p-12 max-w-7xl mx-auto space-y-12 animate-in fade-in duration-1000">
      
      {/* Top Banner */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <div>
          <h1 className="text-4xl font-bold flex items-center gap-3">
            Analysis: <span className="text-gray-500 font-medium">analysis-001</span>
          </h1>
          <p className="text-gray-400 mt-2">Processed via TITAN-4 Model • Feb 27, 2026</p>
        </div>
        <div className="flex items-center gap-3">
           <button className="px-5 py-2.5 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all font-bold flex items-center gap-2">
             <Download className="w-4 h-4" /> Export Report
           </button>
           <button className="px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-500 transition-all font-bold shadow-lg shadow-blue-500/20">
             Share Securely
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Metrics (4/12) */}
        <div className="lg:col-span-4 space-y-8">
           <Card className="p-10 glass flex flex-col items-center justify-center text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-b from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <h3 className="text-gray-400 mb-8 uppercase tracking-widest text-xs font-bold">Fraud Risk Index</h3>
              
              <div className="relative w-56 h-56 mb-6">
                <ResponsiveContainer width="100%" height="100%">
                   <PieChart>
                      <Pie 
                        data={pieData} cx="50%" cy="50%" innerRadius={75} outerRadius={95} paddingAngle={0} dataKey="value" stroke="none"
                        startAngle={225} endAngle={-45}
                      >
                         <Cell fill={COLORS[0]} />
                         <Cell fill={COLORS[1]} />
                      </Pie>
                   </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                   <motion.span 
                     initial={{ scale: 0.5, opacity: 0 }}
                     animate={{ scale: 1, opacity: 1 }}
                     className="text-6xl font-black text-white"
                   >
                     {score}
                   </motion.span>
                   <span className="text-xs text-gray-500 font-bold">CRITICAL THRESHOLD</span>
                </div>
              </div>

              <div className="px-6 py-2 bg-red-500/10 border border-red-500/30 text-red-500 rounded-full font-black text-sm tracking-tighter">
                 {risk} RISK PROBABILITY
              </div>
           </Card>

           <Card className="p-8 glass overflow-hidden">
              <div className="flex justify-between items-center mb-4">
                 <h4 className="text-sm font-bold text-gray-400">Similarity Match</h4>
                 <span className="text-2xl font-black text-rose-500">82%</span>
              </div>
              <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                 <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: "82%" }}
                   transition={{ duration: 1.5, ease: "easeOut" }}
                   className="h-full bg-gradient-to-r from-rose-500 to-orange-500"
                 />
              </div>
              <p className="text-[10px] text-gray-500 mt-4 leading-relaxed uppercase font-bold tracking-wider">
                Matches structural fingerprints of 4 known templates.
              </p>
           </Card>

           <div className="grid grid-cols-2 gap-4">
              <MetricItem icon={<Mail className="w-5 h-5" />} label="Email" status="FAIL" />
              <MetricItem icon={<Phone className="w-5 h-5" />} label="SMS/VoIP" status="FAIL" />
              <MetricItem icon={<Calendar className="w-5 h-5" />} label="Timeline" status="VALID" />
              <MetricItem icon={<ShieldAlert className="w-5 h-5" />} label="Identity" status="FAIL" />
           </div>
        </div>

        {/* Right Column: AI Reasoning (8/12) */}
        <div className="lg:col-span-8 space-y-8">
           
           <Card className="p-8 glass border-blue-500/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4">
                 <Zap className="w-12 h-12 text-blue-500/10" />
              </div>
              <div className="flex items-center gap-4 mb-8">
                 <div className="p-3 bg-blue-500/10 rounded-2xl text-blue-400">
                    <Activity className="w-6 h-6" />
                 </div>
                 <h2 className="text-2xl font-bold">AI Diagnostic Conclusion</h2>
              </div>
              
              <div className="space-y-6 text-gray-300 leading-relaxed text-lg">
                 <p className="bg-white/5 p-4 rounded-xl border border-white/5 italic">
                    "Structural analysis reveals 82% overlap with 'Template-A' used in recent fraud campaigns. Candidate claims overlapping full-time tenure at 'Google' and 'Amazon' during the same 12-month window. Digital footprint analysis found no verified LinkedIn or GitHub presence corresponding to the provided identity."
                 </p>
              </div>
           </Card>

           <Card className="p-8 glass">
              <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                 <AlertTriangle className="w-6 h-6 text-orange-400" />
                 Identified Anomalies
              </h3>
              <div className="space-y-4">
                 <Anomaly flag="Timeline Falsification" desc="Overlapping employment history detected (2022-2023)." severity="HIGH" />
                 <Anomaly flag="Semantic Template" desc="Resume structure follows a known low-quality template." severity="MEDIUM" />
                 <Anomaly flag="Unverified Identity" desc="No social proof or background check match found." severity="HIGH" />
              </div>
           </Card>

           <div className="flex items-center gap-4">
              <Card className="flex-1 p-6 glass bg-black/40 h-48 flex items-center justify-center border-white/5 group relative cursor-pointer">
                 <div className="text-center group-hover:scale-105 transition-transform">
                    <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
                    <p className="font-bold">Resume Text</p>
                    <p className="text-xs text-gray-500 mt-1">Ready for Preview</p>
                 </div>
              </Card>
              <Card className="flex-1 p-6 glass bg-black/40 h-48 flex items-center justify-center border-white/5 group relative cursor-pointer">
                 <div className="text-center group-hover:scale-105 transition-transform">
                    <ExternalLink className="w-10 h-10 text-blue-500 mx-auto mb-3" />
                    <p className="font-bold">Deep Scan</p>
                    <p className="text-xs text-gray-500 mt-1">Run Secondary Check</p>
                 </div>
              </Card>
           </div>

        </div>
      </div>
    </div>
  );
}

function MetricItem({ icon, label, status }: any) {
  const isPass = status === "VALID";
  return (
    <div className={cn(
      "p-4 rounded-2xl border flex flex-col items-center justify-center gap-2",
      isPass ? "bg-emerald-500/5 border-emerald-500/10 text-emerald-400" : "bg-red-500/5 border-red-500/10 text-red-400"
    )}>
      <div className="p-2 bg-white/5 rounded-full">{icon}</div>
      <span className="text-[10px] uppercase font-black tracking-widest">{label}</span>
      <span className="text-[10px] font-bold">{status}</span>
    </div>
  )
}

function Anomaly({ flag, desc, severity }: any) {
  return (
    <div className="p-4 bg-white/5 border border-white/10 rounded-xl flex items-center justify-between group hover:border-white/20 transition-all">
       <div>
          <h4 className="font-bold text-white mb-1">{flag}</h4>
          <p className="text-sm text-gray-400">{desc}</p>
       </div>
       <span className={cn(
         "px-3 py-1 rounded-full text-[10px] font-black tracking-tighter",
         severity === "HIGH" ? "bg-red-500/20 text-red-500" : "bg-orange-500/20 text-orange-500"
       )}>
         {severity}
       </span>
    </div>
  )
}
