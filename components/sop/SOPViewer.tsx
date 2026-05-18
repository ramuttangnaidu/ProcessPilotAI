'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText, Users, CheckSquare, GitBranch, AlertTriangle,
  BarChart2, Download, Copy, Check, Clock, Tag, Shield, BookOpen
} from 'lucide-react';
import type { SOPContent } from '@/types';
import { WorkflowDiagram } from '@/components/workflow/WorkflowDiagram';
import { exportSOPToPDF } from '@/lib/pdf/export';
import { PRIORITY_CONFIG } from '@/lib/utils';
import { toast } from 'sonner';

const TABS = [
  { id: 'overview', label: 'Overview', icon: BookOpen },
  { id: 'procedures', label: 'Procedures', icon: FileText },
  { id: 'roles', label: 'Roles', icon: Users },
  { id: 'checklist', label: 'Checklist', icon: CheckSquare },
  { id: 'workflow', label: 'Workflow', icon: GitBranch },
  { id: 'risks', label: 'Risks', icon: AlertTriangle },
  { id: 'kpis', label: 'KPIs', icon: BarChart2 },
] as const;

interface Props {
  sop: SOPContent;
  sopId: string | null;
}

export function SOPViewer({ sop, sopId }: Props) {
  const [activeTab, setActiveTab] = useState<typeof TABS[number]['id']>('overview');
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
  const [exporting, setExporting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleExportPDF = async () => {
    setExporting(true);
    try {
      await exportSOPToPDF(sop);
      toast.success('PDF exported successfully');
    } catch {
      toast.error('PDF export failed');
    } finally {
      setExporting(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(JSON.stringify(sop, null, 2));
    setCopied(true);
    toast.success('SOP copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleCheck = (id: string) => {
    setCheckedItems(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const checkedCount = checkedItems.size;
  const totalChecklist = sop.checklist?.length ?? 0;

  return (
    <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
      {/* SOP Title Header */}
      <div className="p-6 border-b border-stone-100 bg-gradient-to-r from-orange-50 to-amber-50">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="tag-orange">{sop.version ?? 'v1.0'}</span>
              {sop.departments?.slice(0, 2).map(d => (
                <span key={d} className="text-xs bg-white border border-stone-200 text-stone-600 px-2.5 py-0.5 rounded-full font-medium">{d}</span>
              ))}
            </div>
            <h2 className="text-xl font-bold text-stone-900 leading-tight mb-1">{sop.title}</h2>
            <p className="text-stone-600 text-sm leading-relaxed line-clamp-2">{sop.objective}</p>
            {(sop.effectiveDate || sop.reviewDate) && (
              <div className="flex items-center gap-4 mt-2">
                {sop.effectiveDate && (
                  <div className="flex items-center gap-1.5 text-xs text-stone-500">
                    <Clock className="w-3.5 h-3.5 text-orange-400" />
                    Effective: {new Date(sop.effectiveDate).toLocaleDateString()}
                  </div>
                )}
                {sop.reviewDate && (
                  <div className="flex items-center gap-1.5 text-xs text-stone-500">
                    <Clock className="w-3.5 h-3.5 text-orange-400" />
                    Review: {new Date(sop.reviewDate).toLocaleDateString()}
                  </div>
                )}
              </div>
            )}
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white border border-stone-200 text-stone-600 hover:text-orange-600 hover:border-orange-200 transition-all text-sm font-medium shadow-sm"
            >
              {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button
              onClick={handleExportPDF}
              disabled={exporting}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold hover:from-orange-600 hover:to-amber-600 transition-all text-sm shadow-sm shadow-orange-500/20 disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              {exporting ? 'Exporting...' : 'Export PDF'}
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-stone-100 overflow-x-auto">
        <div className="flex px-4 min-w-max">
          {TABS.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-1.5 px-4 py-3.5 text-sm font-semibold transition-all whitespace-nowrap ${
                  isActive ? 'text-orange-600' : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
                {tab.id === 'checklist' && totalChecklist > 0 && (
                  <span className={`ml-1 text-xs px-1.5 py-0.5 rounded-full font-bold ${
                    checkedCount === totalChecklist ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'
                  }`}>
                    {checkedCount}/{totalChecklist}
                  </span>
                )}
                {isActive && (
                  <motion.div layoutId="tabUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-orange-500 rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {/* ── OVERVIEW ── */}
            {activeTab === 'overview' && (
              <div className="space-y-5">
                {sop.scope && (
                  <div className="p-4 bg-orange-50 rounded-xl border border-orange-100">
                    <h3 className="font-bold text-stone-800 text-sm mb-2 flex items-center gap-2">
                      <Tag className="w-4 h-4 text-orange-500" /> Scope
                    </h3>
                    <p className="text-stone-700 text-sm leading-relaxed">{sop.scope}</p>
                  </div>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { label: 'Steps', value: sop.steps?.length ?? 0, color: 'text-orange-600', bg: 'bg-orange-50 border-orange-100' },
                    { label: 'Roles', value: sop.roles?.length ?? 0, color: 'text-blue-600', bg: 'bg-blue-50 border-blue-100' },
                    { label: 'Checklist', value: sop.checklist?.length ?? 0, color: 'text-green-600', bg: 'bg-green-50 border-green-100' },
                    { label: 'Risks', value: sop.risks?.length ?? 0, color: 'text-red-600', bg: 'bg-red-50 border-red-100' },
                  ].map(stat => (
                    <div key={stat.label} className={`p-4 rounded-xl border text-center ${stat.bg}`}>
                      <div className={`text-2xl font-bold mb-1 ${stat.color}`}>{stat.value}</div>
                      <div className="text-stone-600 text-xs font-semibold">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {sop.departments && sop.departments.length > 0 && (
                  <div>
                    <h3 className="font-bold text-stone-800 text-sm mb-2">Departments Involved</h3>
                    <div className="flex flex-wrap gap-2">
                      {sop.departments.map(d => (
                        <span key={d} className="text-sm bg-stone-100 text-stone-700 px-3 py-1 rounded-full font-medium border border-stone-200">{d}</span>
                      ))}
                    </div>
                  </div>
                )}

                {sop.complianceNotes && sop.complianceNotes.length > 0 && (
                  <div>
                    <h3 className="font-bold text-stone-800 text-sm mb-2 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-orange-500" /> Compliance Notes
                    </h3>
                    <ul className="space-y-2">
                      {sop.complianceNotes.map((note, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-stone-700">
                          <div className="w-5 h-5 rounded-full bg-orange-100 border border-orange-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-orange-600 font-bold text-xs">{i + 1}</span>
                          </div>
                          {note}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* ── PROCEDURES ── */}
            {activeTab === 'procedures' && (
              <div className="space-y-4">
                {sop.steps?.map((step, i) => (
                  <motion.div
                    key={step.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="border border-stone-200 rounded-xl overflow-hidden hover:border-orange-200 transition-colors"
                  >
                    <div className="flex items-center gap-3 px-5 py-3 bg-stone-50 border-b border-stone-100">
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-xs">{step.stepNumber}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-stone-800 text-sm">{step.title}</h3>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-stone-500">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />{step.duration}
                        </span>
                        <span className="bg-white border border-stone-200 text-stone-700 px-2.5 py-1 rounded-full font-medium">{step.responsible}</span>
                      </div>
                    </div>
                    <div className="px-5 py-4">
                      <p className="text-stone-700 text-sm leading-relaxed mb-4">{step.description}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {step.inputs?.length > 0 && (
                          <div>
                            <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1.5">Inputs</div>
                            <ul className="space-y-1">
                              {step.inputs.map((inp, j) => (
                                <li key={j} className="flex items-center gap-1.5 text-xs text-stone-600">
                                  <div className="w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0" />
                                  {inp}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {step.outputs?.length > 0 && (
                          <div>
                            <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1.5">Outputs</div>
                            <ul className="space-y-1">
                              {step.outputs.map((out, j) => (
                                <li key={j} className="flex items-center gap-1.5 text-xs text-stone-600">
                                  <div className="w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0" />
                                  {out}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {step.tools?.length > 0 && (
                          <div>
                            <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1.5">Tools</div>
                            <ul className="space-y-1">
                              {step.tools.map((tool, j) => (
                                <li key={j} className="flex items-center gap-1.5 text-xs text-stone-600">
                                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                                  {tool}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                      {step.notes && (
                        <div className="mt-3 p-3 bg-amber-50 rounded-lg border border-amber-100">
                          <span className="text-xs font-bold text-amber-700">Note: </span>
                          <span className="text-xs text-amber-800">{step.notes}</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* ── ROLES ── */}
            {activeTab === 'roles' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sop.roles?.map((role, i) => (
                  <motion.div
                    key={role.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="bg-stone-50 border border-stone-200 rounded-xl p-5 hover:border-orange-200 transition-colors"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-100 to-amber-100 border border-orange-200 flex items-center justify-center flex-shrink-0">
                        <Users className="w-5 h-5 text-orange-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-stone-900 text-sm">{role.title}</h3>
                        <span className="text-xs text-stone-500">{role.department}</span>
                      </div>
                    </div>
                    {role.responsibilities?.length > 0 && (
                      <div className="mb-3">
                        <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1.5">Responsibilities</div>
                        <ul className="space-y-1">
                          {role.responsibilities.map((r, j) => (
                            <li key={j} className="flex items-start gap-2 text-xs text-stone-700">
                              <div className="w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0 mt-1.5" />
                              {r}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2 bg-white rounded-lg border border-stone-200">
                        <div className="font-bold text-stone-500 mb-0.5">Authority</div>
                        <div className="text-stone-700">{role.authority}</div>
                      </div>
                      <div className="p-2 bg-white rounded-lg border border-stone-200">
                        <div className="font-bold text-stone-500 mb-0.5">Reports To</div>
                        <div className="text-stone-700">{role.reportTo}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* ── CHECKLIST ── */}
            {activeTab === 'checklist' && (
              <div className="space-y-3">
                {totalChecklist > 0 && (
                  <div className="flex items-center justify-between p-3 bg-stone-50 rounded-xl border border-stone-200 mb-4">
                    <span className="text-sm font-semibold text-stone-700">
                      Progress: {checkedCount} of {totalChecklist} completed
                    </span>
                    <div className="flex items-center gap-3">
                      <div className="w-32 h-2 bg-stone-200 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full"
                          animate={{ width: `${totalChecklist > 0 ? (checkedCount / totalChecklist) * 100 : 0}%` }}
                          transition={{ duration: 0.4 }}
                        />
                      </div>
                      <span className="text-xs font-bold text-orange-600">
                        {totalChecklist > 0 ? Math.round((checkedCount / totalChecklist) * 100) : 0}%
                      </span>
                    </div>
                  </div>
                )}

                {sop.checklist?.map((item, i) => {
                  const isChecked = checkedItems.has(item.id);
                  const priority = PRIORITY_CONFIG[item.priority as keyof typeof PRIORITY_CONFIG];
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className={`flex items-center gap-4 p-4 rounded-xl border transition-all cursor-pointer ${
                        isChecked
                          ? 'bg-green-50 border-green-200'
                          : 'bg-white border-stone-200 hover:border-orange-200 hover:bg-orange-50/30'
                      }`}
                      onClick={() => toggleCheck(item.id)}
                    >
                      <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                        isChecked ? 'bg-green-500 border-green-500' : 'border-stone-300 hover:border-orange-400'
                      }`}>
                        {isChecked && <Check className="w-3 h-3 text-white" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className={`text-sm font-medium transition-all ${isChecked ? 'line-through text-stone-400' : 'text-stone-800'}`}>
                          {item.item}
                        </div>
                        <div className="text-xs text-stone-500 mt-0.5">{item.responsible}</div>
                      </div>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-semibold flex-shrink-0 ${priority?.color ?? 'text-stone-500 bg-stone-100'}`}>
                        {priority?.label ?? item.priority}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {/* ── WORKFLOW ── */}
            {activeTab === 'workflow' && (
              <div>
                <div className="mb-4 p-3 bg-orange-50 rounded-xl border border-orange-100">
                  <p className="text-orange-700 text-xs font-medium">
                    {sop.approvalWorkflow?.length ?? 0}-stage approval workflow · Scroll & zoom to navigate · Drag nodes to rearrange
                  </p>
                </div>
                <WorkflowDiagram nodes={sop.approvalWorkflow ?? []} />
              </div>
            )}

            {/* ── RISKS ── */}
            {activeTab === 'risks' && (
              <div className="space-y-3">
                {sop.risks?.map((risk, i) => {
                  const sevMap = {
                    low: { color: 'bg-blue-50 border-blue-200 text-blue-700', dot: 'bg-blue-400' },
                    medium: { color: 'bg-amber-50 border-amber-200 text-amber-700', dot: 'bg-amber-400' },
                    high: { color: 'bg-orange-50 border-orange-200 text-orange-700', dot: 'bg-orange-500' },
                    critical: { color: 'bg-red-50 border-red-200 text-red-700', dot: 'bg-red-500' },
                  };
                  const cfg = sevMap[risk.severity as keyof typeof sevMap] ?? sevMap.medium;
                  return (
                    <motion.div
                      key={risk.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className={`p-5 rounded-xl border ${cfg.color}`}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`w-2 h-2 rounded-full ${cfg.dot}`} />
                        <span className="text-xs font-bold uppercase tracking-wider">{risk.severity}</span>
                        <span className="text-xs ml-auto font-medium">Owner: {risk.owner}</span>
                      </div>
                      <p className="font-semibold text-stone-800 text-sm mb-2">{risk.description}</p>
                      <div className="flex items-start gap-1.5 text-xs">
                        <Shield className="w-3.5 h-3.5 text-stone-500 mt-0.5 flex-shrink-0" />
                        <span className="text-stone-600"><strong className="text-stone-700">Mitigation:</strong> {risk.mitigation}</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {/* ── KPIs ── */}
            {activeTab === 'kpis' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sop.kpis?.map((kpi, i) => (
                  <motion.div
                    key={kpi.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.06 }}
                    className="bg-white border border-stone-200 rounded-xl p-5 hover:border-orange-200 hover:shadow-md transition-all"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-9 h-9 rounded-lg bg-orange-50 border border-orange-100 flex items-center justify-center flex-shrink-0">
                        <BarChart2 className="w-4 h-4 text-orange-500" />
                      </div>
                      <div>
                        <h3 className="font-bold text-stone-900 text-sm">{kpi.metric}</h3>
                        <span className="text-xs text-stone-500">{kpi.owner}</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="p-2.5 bg-orange-50 rounded-lg border border-orange-100 text-center">
                        <div className="text-xs font-bold text-orange-600 mb-0.5">Target</div>
                        <div className="text-sm font-bold text-stone-800">{kpi.target}</div>
                      </div>
                      <div className="p-2.5 bg-stone-50 rounded-lg border border-stone-200 text-center">
                        <div className="text-xs font-bold text-stone-500 mb-0.5">Frequency</div>
                        <div className="text-sm font-bold text-stone-800">{kpi.frequency}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
