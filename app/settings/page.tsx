'use client';

import { motion } from 'framer-motion';
import { Settings, Trash2, Download, AlertTriangle } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export default function SettingsPage() {
  const [cleared, setCleared] = useState(false);

  const handleClearData = () => {
    if (!confirm('This will permanently delete all your locally-saved SOPs. Continue?')) return;
    localStorage.removeItem('processpilot_sops');
    setCleared(true);
    toast.success('All SOP data cleared from this device');
  };

  const handleExportData = () => {
    try {
      const raw = localStorage.getItem('processpilot_sops') || '[]';
      const blob = new Blob([raw], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `processpilot-export-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
      toast.success('Data exported successfully');
    } catch {
      toast.error('Failed to export data');
    }
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-stone-900 mb-1 flex items-center gap-2">
          <Settings className="w-7 h-7 text-orange-500" />
          Settings
        </h1>
        <p className="text-stone-500">Manage your local data and preferences</p>
      </motion.div>

      {/* About */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl border border-orange-100 p-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-md shadow-orange-500/20">
            <Settings className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="font-bold text-stone-900">ProcessPilot AI</div>
            <div className="text-orange-600 text-xs font-semibold">Demo Mode — No Account Required</div>
          </div>
        </div>
        <p className="text-stone-600 text-sm leading-relaxed">
          All your SOPs are stored locally in your browser. No data is sent to any server except the AI generation request (which only sends your process description to Google Gemini).
        </p>
      </motion.div>

      {/* Data management */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
        className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6 space-y-4">
        <h2 className="font-bold text-stone-900 text-lg">Data Management</h2>

        <div className="flex items-center justify-between py-4 border-b border-stone-100">
          <div>
            <div className="font-semibold text-stone-800 text-sm">Export All SOPs</div>
            <div className="text-stone-500 text-xs mt-0.5">Download a JSON backup of all your generated SOPs</div>
          </div>
          <button
            onClick={handleExportData}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-stone-100 text-stone-700 hover:bg-orange-50 hover:text-orange-700 hover:border-orange-200 border border-stone-200 transition-all text-sm font-semibold"
          >
            <Download className="w-4 h-4" />
            Export JSON
          </button>
        </div>

        <div className="flex items-center justify-between py-4">
          <div>
            <div className="font-semibold text-red-600 text-sm">Clear All Data</div>
            <div className="text-stone-500 text-xs mt-0.5">Permanently delete all SOPs from this browser</div>
          </div>
          <button
            onClick={handleClearData}
            disabled={cleared}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 transition-all text-sm font-semibold disabled:opacity-50"
          >
            <Trash2 className="w-4 h-4" />
            {cleared ? 'Cleared' : 'Clear Data'}
          </button>
        </div>
      </motion.div>

      {/* Privacy note */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="bg-amber-50 rounded-2xl border border-amber-200 p-5">
        <div className="flex gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <div>
            <div className="font-semibold text-amber-800 text-sm mb-1">Local Storage Notice</div>
            <p className="text-amber-700 text-xs leading-relaxed">
              Your SOPs are stored in your browser&apos;s localStorage. Clearing browser data, using private mode, or switching devices will not retain your SOPs. Use Export to create backups.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
