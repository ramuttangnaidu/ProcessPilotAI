'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FileText, Users, CheckSquare, GitBranch, Download, BarChart2, Shield, Zap } from 'lucide-react';

const FEATURES = [
  {
    icon: Zap,
    title: 'AI-Powered Generation',
    description: 'Describe your process in plain English. Gemini AI crafts a comprehensive, enterprise-grade SOP in seconds.',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    border: 'border-orange-100',
  },
  {
    icon: FileText,
    title: 'Step-by-Step Procedures',
    description: 'Detailed numbered steps with inputs, outputs, responsible roles, duration estimates, and tool requirements.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
  },
  {
    icon: Users,
    title: 'Roles & Responsibilities',
    description: 'Clear RACI matrix with defined authority, reporting lines, and accountability for every role in your process.',
    color: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-100',
  },
  {
    icon: CheckSquare,
    title: 'Interactive Checklists',
    description: 'Priority-tagged checklist items with responsible parties. Track completion progress in real time.',
    color: 'text-violet-600',
    bg: 'bg-violet-50',
    border: 'border-violet-100',
  },
  {
    icon: GitBranch,
    title: 'Approval Workflow',
    description: 'Visual multi-stage approval flow powered by React Flow. Drag, zoom, and explore your process graph.',
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-100',
  },
  {
    icon: BarChart2,
    title: 'KPIs & Metrics',
    description: 'Automatically generated Key Performance Indicators with targets, measurement frequency, and owners.',
    color: 'text-cyan-600',
    bg: 'bg-cyan-50',
    border: 'border-cyan-100',
  },
  {
    icon: Shield,
    title: 'Risk Management',
    description: 'Severity-classified risk register with mitigation strategies and ownership for compliance readiness.',
    color: 'text-red-600',
    bg: 'bg-red-50',
    border: 'border-red-100',
  },
  {
    icon: Download,
    title: 'PDF Export',
    description: 'Export any SOP as a branded, professionally formatted PDF ready for sharing, printing, or archiving.',
    color: 'text-stone-600',
    bg: 'bg-stone-50',
    border: 'border-stone-200',
  },
];

function FeatureCard({ feature, i }: { feature: typeof FEATURES[0]; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const Icon = feature.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
      className="group bg-white rounded-2xl border border-stone-200 p-6 hover:border-orange-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
    >
      <div className={`w-11 h-11 rounded-xl ${feature.bg} border ${feature.border} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
        <Icon className={`w-5 h-5 ${feature.color}`} />
      </div>
      <h3 className="font-bold text-stone-900 mb-2">{feature.title}</h3>
      <p className="text-stone-500 text-sm leading-relaxed">{feature.description}</p>
    </motion.div>
  );
}

export function FeaturesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="features" className="py-24 px-6" style={{ background: 'var(--background-secondary)' }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-sm font-semibold mb-4">
            <Zap className="w-3.5 h-3.5" />
            Everything You Need
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-stone-900 mb-4">
            Enterprise-grade SOPs,
            <br />
            <span className="gradient-text">generated in seconds</span>
          </h2>
          <p className="text-stone-500 text-lg max-w-2xl mx-auto">
            No templates to fill. No consultants needed. Just describe your process and get a complete SOP instantly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FEATURES.map((f, i) => <FeatureCard key={f.title} feature={f} i={i} />)}
        </div>
      </div>
    </section>
  );
}
