'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Target, History, Settings, UserPlus, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

const LINKS = [
  { href: '/dashboard', label: 'Monitor', icon: LayoutDashboard },
  { href: '/upload', label: 'Analysis Engine', icon: Target },
  { href: '/history', label: 'Audit Logs', icon: History },
  { href: '/settings', label: 'Configuration', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  if (pathname === '/') return null;

  return (
    <aside className="w-72 glass border-r border-white/5 hidden lg:flex flex-col select-none p-6">
      <div className="space-y-8 flex-1">
        <div>
          <p className="px-4 mb-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">Operational</p>
          <div className="space-y-1">
            {LINKS.slice(0, 2).map((link) => (
              <SidebarLink key={link.href} {...link} isActive={pathname === link.href} />
            ))}
          </div>
        </div>

        <div>
          <p className="px-4 mb-4 text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">Management</p>
          <div className="space-y-1">
            {LINKS.slice(2).map((link) => (
              <SidebarLink key={link.href} {...link} isActive={pathname === link.href} />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-auto">
         <Card className="p-4 bg-blue-600/10 border-blue-500/20">
            <div className="flex items-center gap-3 mb-2">
               <Info className="w-4 h-4 text-blue-400" />
               <span className="text-xs font-bold">System Status</span>
            </div>
            <p className="text-[10px] text-gray-400 leading-relaxed">
               Full compliance scan enabled. Model precision set to High.
            </p>
         </Card>
      </div>
    </aside>
  );
}

function SidebarLink({ href, label, icon: Icon, isActive }: any) {
  return (
    <Link 
      href={href}
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-bold text-sm",
        isActive 
          ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/20" 
          : "text-gray-400 hover:text-white hover:bg-white/5"
      )}
    >
      <Icon className="w-5 h-5" />
      {label}
    </Link>
  );
}
