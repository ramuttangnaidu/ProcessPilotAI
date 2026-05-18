'use client';

import { motion, type Variants } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Zap, Sparkles, Play } from 'lucide-react';
import dynamic from 'next/dynamic';

const ParticleBackground = dynamic(
  () => import('@/components/3d/ParticleBackground').then(m => m.ParticleBackground),
  { ssr: false }
);

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 0%, #fff7ed 0%, #fef3e2 40%, #fafaf9 100%)' }}
    >
      {/* 3D Background */}
      <ParticleBackground />

      {/* ── Light beam from top centre ── */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[640px] h-[520px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 80% at 50% 0%, rgba(255,255,255,0.95) 0%, rgba(253,186,116,0.18) 55%, transparent 100%)',
        }}
      />

      {/* ── Big orange glow orbs ── */}
      <motion.div
        className="absolute top-[18%] left-[8%] w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.22) 0%, transparent 70%)', filter: 'blur(40px)' }}
        animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[12%] right-[6%] w-[380px] h-[380px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(251,146,60,0.2) 0%, transparent 70%)', filter: 'blur(48px)' }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(255,237,213,0.45) 0%, transparent 70%)', filter: 'blur(30px)' }}
      />

      {/* ── Subtle grid ── */}
      <div className="absolute inset-0 opacity-30" style={{
        backgroundImage: `linear-gradient(rgba(249,115,22,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(249,115,22,0.07) 1px, transparent 1px)`,
        backgroundSize: '48px 48px',
      }} />

      {/* ── Content ── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
      >

        {/* Badge */}
        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 mb-8">
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold text-orange-700"
            style={{
              background: 'rgba(255,255,255,0.85)',
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(249,115,22,0.25)',
              boxShadow: '0 2px 16px rgba(249,115,22,0.15), inset 0 1px 0 rgba(255,255,255,0.9)',
            }}
          >
            <Sparkles className="w-3.5 h-3.5 text-orange-500" />
            <span>Powered by Google Gemini AI</span>
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl font-black mb-6 leading-[1.05] tracking-tight"
          style={{ color: '#1c1917' }}
        >
          Generate Enterprise
          <br />
          <span
            style={{
              background: 'linear-gradient(135deg, #ea580c 0%, #f97316 35%, #fb923c 60%, #fdba74 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 28px rgba(249,115,22,0.45))',
              display: 'inline-block',
            }}
          >
            SOPs Instantly
          </span>
          <br />
          with AI
        </motion.h1>

        {/* Sub */}
        <motion.p
          variants={itemVariants}
          className="text-lg sm:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
          style={{ color: '#78716c' }}
        >
          Describe your business process in plain English. ProcessPilot AI generates complete, professional SOPs with steps, roles, checklists, approval workflows, and KPIs — in seconds.
        </motion.p>

        {/* No-auth badge */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center gap-2 mb-10 px-4 py-2 rounded-full text-sm font-semibold"
          style={{
            background: 'rgba(240,253,244,0.9)',
            border: '1px solid rgba(74,222,128,0.35)',
            color: '#15803d',
            boxShadow: '0 1px 8px rgba(34,197,94,0.1)',
          }}
        >
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          No account required · Works instantly · Free to use
        </motion.div>

        {/* CTAs */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* Primary — glowing orange */}
          <Link
            href="/generate"
            className="group relative flex items-center gap-2.5 px-9 py-4 rounded-2xl font-bold text-lg text-white overflow-hidden transition-transform hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, #ea580c 0%, #f97316 50%, #fb923c 100%)',
              boxShadow: '0 0 0 1px rgba(249,115,22,0.4), 0 8px 32px rgba(249,115,22,0.45), 0 2px 8px rgba(0,0,0,0.12)',
            }}
          >
            {/* shimmer sweep */}
            <span
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.25) 50%, transparent 70%)',
                animation: 'shimmer-sweep 2.4s ease-in-out infinite',
              }}
            />
            <Zap className="w-5 h-5 relative z-10" />
            <span className="relative z-10">Generate SOP Free</span>
            <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
          </Link>

          {/* Secondary */}
          <a
            href="#how-it-works"
            className="flex items-center gap-2.5 px-9 py-4 rounded-2xl font-bold text-lg transition-all hover:scale-105"
            style={{
              background: 'rgba(255,255,255,0.75)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(249,115,22,0.2)',
              color: '#44403c',
              boxShadow: '0 2px 16px rgba(249,115,22,0.10), inset 0 1px 0 rgba(255,255,255,1)',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.color = '#ea580c';
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(249,115,22,0.5)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 24px rgba(249,115,22,0.22), inset 0 1px 0 rgba(255,255,255,1)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.color = '#44403c';
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(249,115,22,0.2)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 16px rgba(249,115,22,0.10), inset 0 1px 0 rgba(255,255,255,1)';
            }}
          >
            <Play className="w-4 h-4" />
            See How It Works
          </a>
        </motion.div>

        {/* Hero mock UI card */}
        <motion.div
          variants={itemVariants}
          className="mt-16 relative mx-auto max-w-3xl"
        >
          {/* bottom fade */}
          <div className="absolute inset-x-0 bottom-0 h-28 z-10 pointer-events-none rounded-b-2xl"
            style={{ background: 'linear-gradient(to top, #fef3e2, transparent)' }}
          />

          {/* glow ring behind card */}
          <div className="absolute -inset-[2px] rounded-[20px] pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, rgba(249,115,22,0.55) 0%, rgba(251,191,36,0.35) 50%, rgba(249,115,22,0.55) 100%)',
              filter: 'blur(0px)',
            }}
          />

          <div
            className="relative rounded-2xl p-5 text-left overflow-hidden"
            style={{
              background: 'rgba(255,255,255,0.92)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.9)',
              boxShadow: '0 24px 64px rgba(249,115,22,0.15), 0 4px 16px rgba(0,0,0,0.06)',
            }}
          >
            {/* inner white-light top reflection */}
            <div className="absolute top-0 inset-x-0 h-[1px] rounded-t-2xl"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,1) 40%, rgba(255,255,255,1) 60%, transparent)' }}
            />

            {/* Browser chrome */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-400/70" />
              <div className="w-3 h-3 rounded-full bg-amber-400/70" />
              <div className="w-3 h-3 rounded-full bg-green-400/70" />
              <div className="flex-1 ml-2 h-6 rounded-lg flex items-center px-3"
                style={{ background: 'rgba(245,245,244,0.8)', border: '1px solid rgba(229,229,229,0.6)' }}
              >
                <span className="text-stone-400 text-xs font-medium">processpilot.ai/generate</span>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              {[
                { label: 'SOPs Generated', value: '47', color: '#ea580c', bg: 'rgba(255,247,237,0.9)', border: 'rgba(249,115,22,0.2)' },
                { label: 'Active SOPs',    value: '23', color: '#16a34a', bg: 'rgba(240,253,244,0.9)', border: 'rgba(74,222,128,0.2)' },
                { label: 'Templates',      value: '12', color: '#2563eb', bg: 'rgba(239,246,255,0.9)', border: 'rgba(96,165,250,0.2)' },
              ].map(s => (
                <div key={s.label} className="rounded-xl p-3 text-center"
                  style={{ background: s.bg, border: `1px solid ${s.border}` }}
                >
                  <div className="text-2xl font-black mb-1" style={{ color: s.color }}>{s.value}</div>
                  <div className="text-xs font-medium text-stone-500">{s.label}</div>
                </div>
              ))}
            </div>

            {/* SOP items */}
            <div className="space-y-2">
              {[
                { title: 'Employee Onboarding SOP',     status: 'Active', statusColor: '#15803d', statusBg: 'rgba(240,253,244,0.9)', statusBorder: 'rgba(74,222,128,0.3)' },
                { title: 'Customer Support Escalation', status: 'Draft',  statusColor: '#b45309', statusBg: 'rgba(255,251,235,0.9)', statusBorder: 'rgba(251,191,36,0.3)' },
                { title: 'Product Release Process',     status: 'Active', statusColor: '#15803d', statusBg: 'rgba(240,253,244,0.9)', statusBorder: 'rgba(74,222,128,0.3)' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-xl"
                  style={{ background: 'rgba(250,250,249,0.8)', border: '1px solid rgba(231,229,228,0.6)' }}
                >
                  <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(255,237,213,0.8)', border: '1px solid rgba(249,115,22,0.2)' }}
                  >
                    <div className="w-2 h-2 rounded-full" style={{ background: '#f97316' }} />
                  </div>
                  <span className="text-stone-700 text-sm font-medium flex-1">{item.title}</span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full font-semibold"
                    style={{ color: item.statusColor, background: item.statusBg, border: `1px solid ${item.statusBorder}` }}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* shimmer keyframe */}
      <style>{`
        @keyframes shimmer-sweep {
          0%   { transform: translateX(-100%); }
          60%  { transform: translateX(100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  );
}
