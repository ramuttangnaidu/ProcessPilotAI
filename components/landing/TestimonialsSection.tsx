'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote: "We used to spend 2-3 days writing SOPs with consultants. ProcessPilot AI generates a better one in 30 seconds. It's genuinely remarkable.",
    name: "Sarah Chen",
    role: "COO",
    company: "TechFlow Inc",
    avatar: "#F97316",
  },
  {
    quote: "Our compliance team was skeptical about AI-generated SOPs. After reviewing the output quality, they were converted. This is enterprise-grade.",
    name: "Marcus Rodriguez",
    role: "Head of Operations",
    company: "FinanceFirst",
    avatar: "#3B82F6",
  },
  {
    quote: "The workflow visualization alone is worth it. Being able to show stakeholders a visual approval flow — generated automatically — has been a game changer.",
    name: "Priya Patel",
    role: "Process Excellence Lead",
    company: "MedCore Systems",
    avatar: "#16A34A",
  },
  {
    quote: "As a startup, we had no formal processes. Now we have professional SOPs for every critical workflow. We look 10x more credible to enterprise clients.",
    name: "Alex Thompson",
    role: "CEO",
    company: "Launchpad AI",
    avatar: "#7C3AED",
  },
  {
    quote: "The fact that it generates KPIs alongside the SOP steps shows a real understanding of how businesses operate. This isn't just a text generator.",
    name: "Jennifer Wu",
    role: "VP Quality Assurance",
    company: "GlobalOps Corp",
    avatar: "#DC2626",
  },
  {
    quote: "We ran a pilot with 5 different AI tools. ProcessPilot AI produced the most structured, actionable, and complete SOPs by a wide margin.",
    name: "David Kim",
    role: "Director of Strategy",
    company: "Nexus Consulting",
    avatar: "#0891B2",
  },
];

export function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-24 px-6 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-stone-900 mb-4">
            Loved by operations teams
            <br />
            <span className="gradient-text">around the world</span>
          </h2>
          <p className="text-stone-500 text-lg">Join thousands of businesses generating professional SOPs with AI.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="bg-stone-50 border border-stone-200 rounded-2xl p-6 hover:border-orange-200 hover:shadow-md transition-all"
            >
              <Quote className="w-8 h-8 text-orange-200 mb-3" />
              <p className="text-stone-700 text-sm leading-relaxed mb-4 font-medium">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-black text-sm flex-shrink-0" style={{ background: t.avatar }}>
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-stone-900 text-sm">{t.name}</div>
                  <div className="text-stone-500 text-xs">{t.role} · {t.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
