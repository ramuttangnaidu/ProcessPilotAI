'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  PlusCircle, FileText, TrendingUp, Clock, ArrowRight,
  Zap, CheckCircle2, BarChart3, Sparkles, Target
} from 'lucide-react';
import { formatRelativeTime } from '@/lib/utils';
import { getAllSOPs, getStats, type StoredSOP } from '@/lib/storage';

function StatCard({ icon: Icon, label, value, color, bg, delay }: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  color: string;
  bg: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${color}`} />
        </div>
        <TrendingUp className="w-4 h-4 text-green-500 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className="text-3xl font-bold text-stone-900 mb-1">{value}</div>
      <div className="text-stone-500 text-sm">{label}</div>
    </motion.div>
  );
}

export function DashboardClient() {
  const [sops, setSops] = useState<StoredSOP[]>([]);
  const [stats, setStats] = useState({ totalSOPs: 0, activeSOPs: 0, drafts: 0, thisMonth: 0 });

  useEffect(() => {
    setSops(getAllSOPs().slice(0, 6));
    setStats(getStats());
  }, []);

  const timeOfDay = () => {
    const h = new Date().getHours();
    return h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening';
  };

  const statCards = [
    { icon: FileText, label: 'Total SOPs', value: stats.totalSOPs, color: 'text-orange-600', bg: 'bg-orange-50', delay: 0.1 },
    { icon: CheckCircle2, label: 'Active SOPs', value: stats.activeSOPs, color: 'text-green-600', bg: 'bg-green-50', delay: 0.15 },
    { icon: Clock, label: 'Drafts', value: stats.drafts, color: 'text-amber-600', bg: 'bg-amber-50', delay: 0.2 },
    { icon: Zap, label: 'This Month', value: stats.thisMonth, color: 'text-blue-600', bg: 'bg-blue-50', delay: 0.25 },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-start justify-between"
      >
        <div>
          <h1 className="text-3xl font-bold text-stone-900 mb-1">
            Good {timeOfDay()} 👋
          </h1>
          <p className="text-stone-500">Your AI-powered SOP workspace — ready instantly, no account needed.</p>
        </div>
        <Link
          href="/generate"
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold hover:from-orange-600 hover:to-amber-600 transition-all shadow-md shadow-orange-500/20 text-sm"
        >
          <PlusCircle className="w-4 h-4" />
          New SOP
        </Link>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => <StatCard key={card.label} {...card} />)}
      </div>

      {/* Activity overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent SOPs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100">
            <h2 className="font-semibold text-stone-900 flex items-center gap-2">
              <FileText className="w-4 h-4 text-orange-500" />
              Recent SOPs
            </h2>
            <Link href="/sops" className="text-orange-500 hover:text-orange-600 text-sm flex items-center gap-1 font-medium transition-colors">
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-stone-50">
            {sops.length === 0 ? (
              <div className="p-12 text-center">
                <div className="w-14 h-14 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-7 h-7 text-orange-500" />
                </div>
                <p className="text-stone-500 text-sm mb-4 font-medium">No SOPs yet — generate your first one!</p>
                <Link
                  href="/generate"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 text-white text-sm font-semibold hover:bg-orange-600 transition-colors shadow-sm shadow-orange-500/20"
                >
                  <Zap className="w-4 h-4" />
                  Generate SOP
                </Link>
              </div>
            ) : (
              sops.map((sop) => (
                <Link
                  key={sop.id}
                  href={`/sops/${sop.id}`}
                  className="flex items-center gap-4 px-6 py-4 hover:bg-stone-50 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-lg bg-orange-50 border border-orange-100 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-4 h-4 text-orange-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-stone-800 font-medium text-sm truncate group-hover:text-orange-600 transition-colors">
                      {sop.title}
                    </div>
                    <div className="text-stone-400 text-xs mt-0.5">
                      {sop.departments?.join(', ')} · {formatRelativeTime(sop.created_at)}
                    </div>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium flex-shrink-0 ${
                    sop.status === 'active' ? 'bg-green-50 text-green-700 border border-green-200' :
                    sop.status === 'archived' ? 'bg-stone-100 text-stone-500 border border-stone-200' :
                    'bg-amber-50 text-amber-700 border border-amber-200'
                  }`}>
                    {sop.status.charAt(0).toUpperCase() + sop.status.slice(1)}
                  </span>
                </Link>
              ))
            )}
          </div>
        </motion.div>

        {/* Right column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="space-y-4"
        >
          {/* Quick Actions */}
          <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-5">
            <h2 className="font-semibold text-stone-900 mb-4">Quick Actions</h2>
            <div className="space-y-2">
              {[
                { href: '/generate', icon: Zap, label: 'Generate new SOP', color: 'text-orange-500', bg: 'bg-orange-50' },
                { href: '/templates', icon: FileText, label: 'Browse templates', color: 'text-blue-500', bg: 'bg-blue-50' },
                { href: '/sops', icon: CheckCircle2, label: 'Manage SOPs', color: 'text-green-500', bg: 'bg-green-50' },
              ].map((action) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={action.href}
                    href={action.href}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-stone-50 transition-all group border border-transparent hover:border-stone-100"
                  >
                    <div className={`w-8 h-8 rounded-lg ${action.bg} flex items-center justify-center ${action.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-stone-600 text-sm group-hover:text-stone-900 transition-colors flex-1 font-medium">{action.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-stone-300 group-hover:text-orange-500 group-hover:translate-x-0.5 transition-all" />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Status Breakdown */}
          <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="w-4 h-4 text-orange-500" />
              <h2 className="font-semibold text-stone-900">Status Overview</h2>
            </div>
            <div className="space-y-3">
              {[
                { label: 'Active', value: stats.activeSOPs, total: stats.totalSOPs, color: 'bg-green-500' },
                { label: 'Draft', value: stats.drafts, total: stats.totalSOPs, color: 'bg-amber-400' },
                { label: 'Archived', value: Math.max(0, stats.totalSOPs - stats.activeSOPs - stats.drafts), total: stats.totalSOPs, color: 'bg-stone-300' },
              ].map((item) => {
                const pct = stats.totalSOPs > 0 ? Math.round((item.value / stats.totalSOPs) * 100) : 0;
                return (
                  <div key={item.label}>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-stone-600 text-xs font-medium">{item.label}</span>
                      <span className="text-stone-400 text-xs">{item.value} ({pct}%)</span>
                    </div>
                    <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
                        className={`h-full ${item.color} rounded-full`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            {stats.totalSOPs === 0 && (
              <p className="text-stone-400 text-xs text-center mt-3">Generate your first SOP to see stats</p>
            )}
          </div>

          {/* Tip */}
          <div className="rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-100 p-4">
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-4 h-4 text-orange-500" />
              <span className="text-orange-700 text-sm font-semibold">Pro Tip</span>
            </div>
            <p className="text-stone-600 text-xs leading-relaxed">
              Include department names, tools used, and expected outcomes in your description for richer, more detailed SOPs.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
