'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap, LayoutDashboard, FileText, Layers, History,
  Settings, ChevronRight, Sparkles
} from 'lucide-react';

const NAV = [
  { href: '/dashboard',  label: 'Dashboard',   icon: LayoutDashboard },
  { href: '/generate',   label: 'Generate SOP', icon: Zap,      highlight: true },
  { href: '/sops',       label: 'My SOPs',      icon: FileText },
  { href: '/templates',  label: 'Templates',    icon: Layers },
  { href: '/history',    label: 'History',      icon: History },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="w-64 h-screen flex flex-col shrink-0 fixed left-0 top-0 z-20"
      style={{
        background: 'white',
        borderRight: '1px solid #E7E5E0',
        boxShadow: '2px 0 20px rgba(0,0,0,0.04)',
      }}
    >
      {/* Subtle top glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-300/40 to-transparent" />

      {/* Logo — links to landing page */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-stone-100">
        <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center flex-shrink-0 shadow-md shadow-orange-500/25">
            <Zap style={{ width: 18, height: 18 }} className="text-white" />
          </div>
          <div>
            <div className="flex items-baseline gap-0.5">
              <span className="font-black text-stone-900 text-sm tracking-tight leading-none">ProcessPilot</span>
              <span className="font-black text-orange-500 text-sm leading-none">AI</span>
            </div>
            <div className="text-stone-400 text-[10px] font-medium mt-0.5 tracking-wide">SOP Generator</div>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto">
        {NAV.map(item => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ x: 2 }}
                className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all cursor-pointer ${
                  isActive
                    ? 'bg-gradient-to-r from-orange-50 to-amber-50 text-orange-700 border border-orange-100'
                    : 'text-stone-500 hover:bg-stone-50 hover:text-stone-800'
                }`}
              >
                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full bg-orange-500"
                  />
                )}

                <Icon
                  className={`flex-shrink-0 transition-colors ${
                    isActive ? 'text-orange-500' : 'text-stone-400'
                  } ${item.highlight && !isActive ? 'text-orange-400' : ''}`}
                  size={18}
                />

                <span className={`text-sm font-semibold truncate flex-1 ${isActive ? 'text-orange-700' : ''}`}>
                  {item.label}
                </span>

                {isActive && <ChevronRight size={14} className="text-orange-400 flex-shrink-0" />}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="px-2 pb-4 space-y-1 border-t border-stone-100 pt-3">
        <Link href="/settings">
          <div className={`flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all ${
            pathname === '/settings'
              ? 'bg-orange-50 text-orange-700 border border-orange-100'
              : 'text-stone-400 hover:bg-stone-50 hover:text-stone-700'
          }`}>
            <Settings size={18} className="flex-shrink-0" />
            <span className="text-sm font-semibold flex-1">Settings</span>
          </div>
        </Link>

        {/* Free plan badge */}
        <div className="mx-1 mt-2 p-3 rounded-xl bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-100">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles size={13} className="text-orange-500 flex-shrink-0" />
            <span className="text-orange-700 font-bold text-xs">Free Plan</span>
          </div>
          <p className="text-stone-500 text-[10px] leading-tight">Unlimited SOPs. No account needed.</p>
        </div>
      </div>
    </aside>
  );
}
