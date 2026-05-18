'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight, Zap } from 'lucide-react';

export function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500 via-amber-500 to-orange-600" />
          <div className="absolute inset-0 dot-grid opacity-20" />

          {/* Glow blobs */}
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-amber-300/20 blur-3xl" />

          <div className="relative z-10 p-12 md:p-16 text-center text-white">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 text-white text-sm font-semibold mb-6 border border-white/30"
            >
              <Zap className="w-3.5 h-3.5" />
              Ready in 30 seconds
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.25 }}
              className="text-4xl md:text-5xl font-black mb-4 leading-tight"
            >
              Your first SOP is
              <br />
              30 seconds away
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-orange-100 text-lg mb-8 max-w-xl mx-auto"
            >
              No account. No credit card. No setup. Just describe your process and watch AI create a professional SOP instantly.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.35 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/generate"
                className="group flex items-center gap-3 px-8 py-4 rounded-2xl bg-white text-orange-600 font-black text-lg hover:bg-orange-50 transition-all shadow-xl hover:scale-105"
              >
                <Zap className="w-5 h-5" />
                Generate Free SOP
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/dashboard"
                className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-white/15 text-white font-bold text-lg hover:bg-white/25 transition-all border border-white/30"
              >
                View Dashboard
              </Link>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="mt-6 text-orange-100/70 text-sm"
            >
              ✓ No account required &nbsp;·&nbsp; ✓ Unlimited generation &nbsp;·&nbsp; ✓ PDF export included
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
