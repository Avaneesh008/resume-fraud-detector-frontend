'use client';

import Link from 'next/link';
import { ShieldAlert, Bell, Settings, Bot } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="h-16 glass border-b border-white/5 flex items-center justify-between px-6 sticky top-0 z-50">
      <Link href="/" className="flex items-center gap-3 hover:scale-105 transition-transform">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center glow-blue shadow-2xl">
          <Bot className="w-6 h-6 text-white" />
        </div>
        <div className="flex flex-col">
           <span className="font-black text-xl tracking-tighter leading-none">FRAUD DEFENSE</span>
           <span className="text-[10px] text-gray-500 font-bold tracking-[0.2em]">TITAN SECURITY v1.0</span>
        </div>
      </Link>

      <div className="flex items-center gap-4">
        <button className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full border border-white/10 text-xs font-bold text-gray-400 group hover:text-white transition-colors">
           <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Live Pulse
        </button>
        <div className="h-6 w-px bg-white/10" />
        <button className="p-2 text-gray-400 hover:text-white transition-colors"><Bell className="w-5 h-5" /></button>
        <Link href="/settings" className="p-2 text-gray-400 hover:text-white transition-colors"><Settings className="w-5 h-5" /></Link>
      </div>
    </nav>
  );
}
