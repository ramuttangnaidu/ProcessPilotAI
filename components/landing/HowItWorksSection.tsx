'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { MessageSquare, Cpu, FileCheck, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const STEPS = [
  {
    step: '01',
    icon: MessageSquare,
    title: 'Describe Your Process',
    description: 'Type a plain-English description of your business process. No special format needed — just explain what happens, who\'s involved, and what the goal is.',
    color: 'text-orange-600',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    accent: 'bg-orange-500',
  },
  {
    step: '02',
    icon: Cpu,
    title: 'AI Generates Your SOP',
    description: 'Google Gemini AI analyzes your description and generates a complete enterprise-grade SOP with steps, roles, risks, KPIs, checklists, and approval workflows.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    accent: 'bg-blue-500',
  },
  {
    step: '03',
    icon: FileCheck,
    title: 'Review, Export & Share',
    description: 'Explore your SOP across 7 tabs. Mark checklist items, visualize the approval workflow, and export a branded PDF ready for your team.',
    color: 'text-green-600',
    bg: 'bg-green-50',
    border: 'border-green-200',
    accent: 'bg-green-500',
  },
];

export function HowItWorksSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="how-it-works" className="py-24 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-sm font-semibold mb-4">
            <Cpu className="w-3.5 h-3.5" />
            How It Works
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-stone-900 mb-4">
            From description to
            <br />
            <span className="gradient-text">professional SOP in 30 seconds</span>
          </h2>
          <p className="text-stone-500 text-lg max-w-xl mx-auto">
            Three simple steps. No expertise required. No account needed.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connector line */}
          <div className="absolute top-12 left-1/2 -translate-x-1/2 w-px h-[calc(100%-6rem)] bg-gradient-to-b from-orange-200 via-blue-200 to-green-200 hidden md:block" />

          <div className="space-y-12">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              const isRight = i % 2 === 1;
              return (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, x: isRight ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`flex items-center gap-8 ${isRight ? 'md:flex-row-reverse' : 'md:flex-row'} flex-col`}
                >
                  {/* Content */}
                  <div className={`flex-1 ${isRight ? 'md:text-right' : ''}`}>
                    <div className={`inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest mb-3 px-3 py-1 rounded-full ${step.bg} ${step.color} border ${step.border}`}>
                      Step {step.step}
                    </div>
                    <h3 className="text-2xl font-black text-stone-900 mb-3">{step.title}</h3>
                    <p className="text-stone-500 leading-relaxed">{step.description}</p>
                  </div>

                  {/* Center icon */}
                  <div className="flex-shrink-0 relative z-10">
                    <div className={`w-20 h-20 rounded-2xl ${step.bg} border-2 ${step.border} flex items-center justify-center shadow-lg`}>
                      <Icon className={`w-9 h-9 ${step.color}`} />
                    </div>
                    <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full ${step.accent} shadow-md`} />
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="flex-1 hidden md:block" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Link
            href="/generate"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold text-lg hover:from-orange-600 hover:to-amber-600 transition-all shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:scale-105"
          >
            Try It Free Now
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
