'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import type { StoredSOP } from '@/lib/storage';

interface Props {
  sops: StoredSOP[];
}

export function SOPActivityChart({ sops }: Props) {
  const chartData = useMemo(() => {
    const days: { label: string; date: string; count: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      const label = i === 0 ? 'Today' : i === 1 ? 'Yesterday' : d.toLocaleDateString('en-US', { weekday: 'short' });
      const count = sops.filter(s => s.created_at.split('T')[0] === dateStr).length;
      days.push({ label, date: dateStr, count });
    }
    return days;
  }, [sops]);

  const maxCount = Math.max(...chartData.map(d => d.count), 1);
  const thisWeek = sops.filter(s => {
    const weekAgo = new Date(); weekAgo.setDate(weekAgo.getDate() - 7);
    return new Date(s.created_at) >= weekAgo;
  }).length;

  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-stone-900 text-sm">SOP Activity</h2>
        <span className="text-stone-400 text-xs font-medium">Last 7 days</span>
      </div>

      <div className="flex items-end gap-2" style={{ height: '80px' }}>
        {chartData.map((day, i) => {
          const height = maxCount > 0 ? (day.count / maxCount) * 100 : 0;
          return (
            <div key={day.date} className="flex-1 flex flex-col items-center gap-1.5" style={{ height: '80px' }}>
              <div className="w-full relative group cursor-default flex-1">
                {/* Tooltip */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-stone-900 text-white text-xs px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none shadow-lg">
                  {day.count} SOP{day.count !== 1 ? 's' : ''}
                </div>
                {/* Bar track */}
                <div className="absolute inset-x-0 bottom-0 h-full bg-stone-100 rounded-t-md" />
                {/* Bar fill */}
                <motion.div
                  className="absolute inset-x-0 bottom-0 rounded-t-md"
                  initial={{ height: 0 }}
                  animate={{ height: `${Math.max(height, day.count > 0 ? 12 : 0)}%` }}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: 'easeOut' }}
                  style={{
                    background: day.count > 0
                      ? 'linear-gradient(to top, #F97316, #F59E0B)'
                      : 'transparent',
                    boxShadow: day.count > 0 ? '0 -2px 8px rgba(249,115,22,0.2)' : 'none',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Day labels */}
      <div className="flex items-center gap-2 mt-1.5">
        {chartData.map(day => (
          <div key={day.date} className="flex-1 text-center">
            <span className="text-stone-400 text-xs font-medium">{day.label.slice(0, 3)}</span>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-4 pt-4 border-t border-stone-100 flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-orange-400" />
          <span className="text-stone-500 text-xs font-medium">{thisWeek} this week</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-stone-500 text-xs font-medium">{sops.length} total</span>
        </div>
      </div>
    </div>
  );
}
