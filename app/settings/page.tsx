'use client';

import { Card } from '@/components/ui/card';
import { Save, Terminal, Shield, Zap, Globe } from 'lucide-react';

export default function Settings() {
  return (
    <div className="p-8 lg:p-12 max-w-4xl mx-auto space-y-12 animate-in fade-in">
      <div className="text-center md:text-left">
        <h1 className="text-4xl font-black">Configuration</h1>
        <p className="text-gray-400 mt-2">Fine-tune the TITAN-4 analysis engine and global UI parameters.</p>
      </div>

      <div className="grid gap-8">
        <Card className="p-8 glass space-y-8">
          <div className="flex items-center gap-4 border-b border-white/5 pb-6">
             <div className="p-2 bg-blue-500/10 rounded-lg"><Globe className="w-5 h-5 text-blue-400" /></div>
             <h3 className="text-xl font-bold">Network & API</h3>
          </div>
          <div className="space-y-6">
             <div>
                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3">Gateway Endpoint</label>
                <input 
                  type="text" 
                  defaultValue="https://gateway.titan-security.ai/v1" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 outline-none transition-colors" 
                />
             </div>
             <div>
                <label className="block text-xs font-black text-gray-500 uppercase tracking-widest mb-3">Access Credential (SK)</label>
                <input 
                  type="password" 
                  defaultValue="sk_analysis_private_88x22" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-blue-500 outline-none transition-colors" 
                />
             </div>
          </div>
        </Card>

        <Card className="p-8 glass space-y-8">
           <div className="flex items-center gap-4 border-b border-white/5 pb-6">
             <div className="p-2 bg-purple-500/10 rounded-lg"><Shield className="w-5 h-5 text-purple-400" /></div>
             <h3 className="text-xl font-bold">Logic Parameters</h3>
          </div>
          <div className="space-y-6">
             <SettingToggle title="Strict Timeline Match" desc="Flag any overlap exceeding 14 cumulative days." active={true} />
             <SettingToggle title="Metadata Deep Scan" desc="Analyze hidden PDF metadata for previous author signatures." active={false} />
             <SettingToggle title="Social Verification" desc="Cross-reference candidate with LinkedIn/GitHub indices." active={true} />
          </div>
        </Card>
        
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-gray-500 font-bold">
               <Terminal className="w-4 h-4" /> v1.0.4-stable
            </div>
            <button className="px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-black rounded-xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-blue-500/20 flex items-center gap-2">
               <Save className="w-5 h-5" /> Commit Changes
            </button>
        </div>
      </div>
    </div>
  );
}

function SettingToggle({ title, desc, active }: any) {
  return (
    <div className="flex items-center justify-between py-2 group">
       <div className="flex-1">
          <h4 className="font-bold text-white group-hover:text-blue-400 transition-colors">{title}</h4>
          <p className="text-xs text-gray-500">{desc}</p>
       </div>
       <div className={cn(
         "w-12 h-6 rounded-full relative cursor-pointer transition-colors",
         active ? "bg-blue-600" : "bg-white/10"
       )}>
          <div className={cn(
            "absolute top-1 w-4 h-4 bg-white rounded-full transition-all",
            active ? "right-1" : "left-1"
          )} />
       </div>
    </div>
  )
}
