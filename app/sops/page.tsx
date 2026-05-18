'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { FileText, Search, Plus, Trash2, Archive, CheckCircle2, Sparkles, Filter } from 'lucide-react';
import { toast } from 'sonner';
import { formatRelativeTime } from '@/lib/utils';
import { getAllSOPs, deleteSOP, updateSOPStatus, type StoredSOP } from '@/lib/storage';

const STATUS_OPTIONS = ['all', 'draft', 'active', 'archived'] as const;

export default function SOPsPage() {
  const [sops, setSops] = useState<StoredSOP[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<typeof STATUS_OPTIONS[number]>('all');

  const load = () => setSops(getAllSOPs());
  useEffect(() => { load(); }, []);

  const filtered = sops.filter(s => {
    const matchesSearch = s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.objective?.toLowerCase().includes(search.toLowerCase()) ||
      s.departments?.some(d => d.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleDelete = (id: string) => {
    if (!confirm('Delete this SOP permanently?')) return;
    deleteSOP(id);
    load();
    toast.success('SOP deleted');
  };

  const handleStatus = (id: string, status: StoredSOP['status']) => {
    updateSOPStatus(id, status);
    load();
    toast.success(`SOP marked as ${status}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-stone-900 mb-1 flex items-center gap-2">
            <FileText className="w-7 h-7 text-orange-500" />
            My SOPs
          </h1>
          <p className="text-stone-500">{sops.length} SOP{sops.length !== 1 ? 's' : ''} saved locally</p>
        </div>
        <Link
          href="/generate"
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold hover:from-orange-600 hover:to-amber-600 transition-all shadow-md shadow-orange-500/20 text-sm"
        >
          <Plus className="w-4 h-4" />
          Generate SOP
        </Link>
      </motion.div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            placeholder="Search SOPs..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-white border border-stone-200 rounded-xl text-sm text-stone-800 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all shadow-sm"
          />
        </div>
        <div className="flex items-center gap-1.5 bg-white border border-stone-200 rounded-xl p-1 shadow-sm">
          <Filter className="w-3.5 h-3.5 text-stone-400 ml-1.5" />
          {STATUS_OPTIONS.map(s => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${
                statusFilter === s ? 'bg-orange-500 text-white shadow-sm' : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
          <div className="w-16 h-16 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-orange-400" />
          </div>
          <h3 className="text-stone-700 font-semibold mb-2">{sops.length === 0 ? 'No SOPs yet' : 'No results found'}</h3>
          <p className="text-stone-400 text-sm mb-6">
            {sops.length === 0 ? 'Generate your first AI-powered SOP to get started' : 'Try adjusting your search or filter'}
          </p>
          {sops.length === 0 && (
            <Link href="/generate" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 text-white text-sm font-semibold hover:bg-orange-600 transition-colors shadow-sm">
              Generate SOP
            </Link>
          )}
        </motion.div>
      ) : (
        <div className="space-y-3">
          <AnimatePresence>
            {filtered.map((sop, i) => (
              <motion.div
                key={sop.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: i * 0.04 }}
                className="bg-white rounded-2xl border border-stone-200 shadow-sm hover:shadow-md hover:border-orange-200 transition-all p-5 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <FileText className="w-5 h-5 text-orange-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <Link
                          href={`/sops/${sop.id}`}
                          className="font-semibold text-stone-900 hover:text-orange-600 transition-colors line-clamp-1"
                        >
                          {sop.title}
                        </Link>
                        <p className="text-stone-500 text-sm mt-0.5 line-clamp-2">{sop.objective}</p>
                      </div>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-semibold flex-shrink-0 ${
                        sop.status === 'active' ? 'bg-green-50 text-green-700 border border-green-200' :
                        sop.status === 'archived' ? 'bg-stone-100 text-stone-500 border border-stone-200' :
                        'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}>
                        {sop.status.charAt(0).toUpperCase() + sop.status.slice(1)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-3">
                        {sop.departments?.slice(0, 3).map(d => (
                          <span key={d} className="text-xs bg-stone-100 text-stone-600 px-2.5 py-0.5 rounded-full font-medium">{d}</span>
                        ))}
                        <span className="text-stone-400 text-xs">{formatRelativeTime(sop.created_at)}</span>
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {sop.status !== 'active' && (
                          <button
                            onClick={() => handleStatus(sop.id, 'active')}
                            title="Mark Active"
                            className="p-1.5 rounded-lg hover:bg-green-50 text-stone-400 hover:text-green-600 transition-colors"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                        )}
                        {sop.status !== 'archived' && (
                          <button
                            onClick={() => handleStatus(sop.id, 'archived')}
                            title="Archive"
                            className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-400 hover:text-stone-700 transition-colors"
                          >
                            <Archive className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => handleDelete(sop.id)}
                          title="Delete"
                          className="p-1.5 rounded-lg hover:bg-red-50 text-stone-400 hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
