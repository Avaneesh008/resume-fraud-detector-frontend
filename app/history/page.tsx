'use client';

import { Card } from '@/components/ui/card';
import { Search, Filter, ArrowUpRight, FileText } from 'lucide-react';
import Link from 'next/link';

const HISTORY = [
  { id: 'analysis-001', name: 'Software_Engineer_CV.pdf', score: 74, date: 'Feb 27, 2026', risk: 'HIGH' },
  { id: 'analysis-002', name: 'Product_Manager_Profile.pdf', score: 12, date: 'Feb 26, 2026', risk: 'LOW' },
  { id: 'analysis-003', name: 'Resume_Draft_Final.docx', score: 45, date: 'Feb 25, 2026', risk: 'MEDIUM' },
  { id: 'analysis-004', name: 'Senior_Dev_Test.pdf', score: 92, date: 'Feb 24, 2026', risk: 'HIGH' },
  { id: 'analysis-005', name: 'Marketing_Lead_Resume.pdf', score: 8, date: 'Feb 23, 2026', risk: 'LOW' },
];

export default function HistoryPage() {
  return (
    <div className="p-8 lg:p-12 max-w-7xl mx-auto space-y-10 animate-in fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black tracking-tight">Audit History</h1>
          <p className="text-gray-400 mt-2">Comprehensive logs of all analysis sub-processes.</p>
        </div>
        <div className="flex items-center gap-3 bg-white/5 p-2 rounded-2xl border border-white/10">
           <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input type="text" placeholder="Filter logs..." className="bg-transparent border-none outline-none pl-10 pr-4 py-1.5 text-sm w-48 lg:w-64" />
           </div>
           <button className="p-2 hover:bg-white/10 rounded-xl transition-colors"><Filter className="w-4 h-4 text-gray-400" /></button>
        </div>
      </div>

      <div className="grid gap-4">
        {HISTORY.map((item, idx) => (
          <Link href={`/results/${item.id}`} key={item.id}>
             <Card className="p-6 glass border-white/5 hover:border-white/20 transition-all flex items-center group cursor-pointer">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-gray-400 border border-white/5 mr-6 group-hover:scale-110 transition-transform">
                   <FileText className="w-6 h-6" />
                </div>
                <div className="flex-1">
                   <h3 className="font-bold text-white text-lg flex items-center gap-2">
                     {item.name} 
                     <span className="text-[10px] text-gray-500 font-mono">#{item.id}</span>
                   </h3>
                   <p className="text-sm text-gray-500 font-medium">Scan completed on {item.date}</p>
                </div>
                <div className="flex items-center gap-8">
                   <div className="text-right">
                      <p className={`text-2xl font-black ${
                        item.risk === 'HIGH' ? 'text-red-500' : item.risk === 'MEDIUM' ? 'text-orange-500' : 'text-emerald-500'
                      }`}>{item.score}%</p>
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">{item.risk} PROBABILITY</p>
                   </div>
                   <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                      <ArrowUpRight className="w-5 h-5 text-gray-500 group-hover:text-white" />
                   </div>
                </div>
             </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
