'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { History, FileText, Calendar, ChevronRight, Sparkles } from 'lucide-react';
import { getAllSOPs, type StoredSOP } from '@/lib/storage';
import { formatDate } from '@/lib/utils';

function groupByDate(sops: StoredSOP[]) {
  const groups: Record<string, StoredSOP[]> = {};
  const today = new Date(); today.setHours(0,0,0,0);
  const yesterday = new Date(today); yesterday.setDate(yesterday.getDate() - 1);
  const weekAgo = new Date(today); weekAgo.setDate(weekAgo.getDate() - 7);

  for (const sop of sops) {
    const d = new Date(sop.created_at); d.setHours(0,0,0,0);
    let label: string;
    if (d.getTime() === today.getTime()) label = 'Today';
    else if (d.getTime() === yesterday.getTime()) label = 'Yesterday';
    else if (d >= weekAgo) label = 'This Week';
    else label = formatDate(sop.created_at);
    (groups[label] ??= []).push(sop);
  }
  return groups;
}

export default function HistoryPage() {
  const [groups, setGroups] = useState<Record<string, StoredSOP[]>>({});
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const all = getAllSOPs();
    setTotal(all.length);
    setGroups(groupByDate(all));
  }, []);

  const groupOrder = ['Today', 'Yesterday', 'This Week'];
  const sortedKeys = [
    ...groupOrder.filter(k => groups[k]),
    ...Object.keys(groups).filter(k => !groupOrder.includes(k)).sort((a, b) => b.localeCompare(a)),
  ];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-stone-900 mb-1 flex items-center gap-2">
          <History className="w-7 h-7 text-orange-500" />
          History
        </h1>
        <p className="text-stone-500">{total} SOP{total !== 1 ? 's' : ''} generated, grouped by date</p>
      </motion.div>

      {total === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24">
          <div className="w-16 h-16 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center mx-auto mb-4">
            <History className="w-8 h-8 text-orange-300" />
          </div>
          <h3 className="text-stone-700 font-semibold mb-2">No history yet</h3>
          <p className="text-stone-400 text-sm mb-6">Generate your first SOP to start building your history</p>
          <Link href="/generate" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-colors text-sm shadow-sm">
            <Sparkles className="w-4 h-4" />
            Generate SOP
          </Link>
        </motion.div>
      ) : (
        <div className="space-y-8">
          {sortedKeys.map((label, gi) => (
            <motion.div key={label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: gi * 0.08 }}>
              <div className="flex items-center gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-orange-400" />
                  <span className="text-sm font-bold text-stone-700">{label}</span>
                </div>
                <div className="flex-1 h-px bg-stone-100" />
                <span className="text-xs text-stone-400 font-medium">{groups[label].length} SOP{groups[label].length !== 1 ? 's' : ''}</span>
              </div>

              <div className="space-y-2">
                <AnimatePresence>
                  {groups[label].map((sop, i) => (
                    <motion.div
                      key={sop.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      <Link
                        href={`/sops/${sop.id}`}
                        className="flex items-center gap-4 p-4 bg-white rounded-xl border border-stone-200 shadow-sm hover:border-orange-200 hover:shadow-md transition-all group"
                      >
                        <div className="w-9 h-9 rounded-lg bg-orange-50 border border-orange-100 flex items-center justify-center flex-shrink-0">
                          <FileText className="w-4 h-4 text-orange-500" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-stone-800 text-sm truncate group-hover:text-orange-600 transition-colors">
                            {sop.title}
                          </div>
                          <div className="text-stone-400 text-xs mt-0.5">
                            {sop.departments?.slice(0,3).join(', ')} · {new Date(sop.created_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                          </div>
                        </div>
                        <span className={`text-xs px-2.5 py-1 rounded-full font-semibold flex-shrink-0 ${
                          sop.status === 'active' ? 'bg-green-50 text-green-700 border border-green-200' :
                          sop.status === 'archived' ? 'bg-stone-100 text-stone-500 border border-stone-200' :
                          'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          {sop.status.charAt(0).toUpperCase() + sop.status.slice(1)}
                        </span>
                        <ChevronRight className="w-4 h-4 text-stone-300 group-hover:text-orange-400 group-hover:translate-x-0.5 transition-all flex-shrink-0" />
                      </Link>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
