'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Check, Zap, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const PLANS = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'Perfect for individuals and small teams exploring AI-powered SOPs.',
    features: [
      'Unlimited SOP generation',
      'All 7 SOP sections',
      'Interactive checklists',
      'Workflow visualization',
      'PDF export',
      '9 industry templates',
      'Local browser storage',
    ],
    cta: 'Get Started Free',
    href: '/generate',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: 'per month',
    description: 'For growing teams that need collaboration, versioning, and integrations.',
    features: [
      'Everything in Free',
      'Cloud SOP storage',
      'Team collaboration',
      'Version history',
      'Custom branding on PDFs',
      'Slack & Notion integration',
      'Priority AI generation',
      'Custom templates',
    ],
    cta: 'Start Free Trial',
    href: '/generate',
    highlight: true,
    badge: 'Most Popular',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'contact us',
    description: 'For large organizations needing SSO, compliance, and dedicated support.',
    features: [
      'Everything in Pro',
      'SSO / SAML',
      'Compliance audit logs',
      'SLA guarantee',
      'Dedicated success manager',
      'Custom AI fine-tuning',
      'On-premise option',
    ],
    cta: 'Contact Sales',
    href: '/generate',
    highlight: false,
  },
];

export function PricingSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="pricing" className="py-24 px-6" style={{ background: 'var(--background-secondary)' }}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-700 text-sm font-semibold mb-4">
            <Zap className="w-3.5 h-3.5" />
            Simple Pricing
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-stone-900 mb-4">
            Start free,
            <span className="gradient-text"> scale as you grow</span>
          </h2>
          <p className="text-stone-500 text-lg">No credit card required. Generate SOPs immediately.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl p-6 ${
                plan.highlight
                  ? 'bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-2xl shadow-orange-500/30 scale-105'
                  : 'bg-white border border-stone-200 shadow-sm hover:shadow-md hover:border-orange-200 transition-all'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-stone-900 text-white text-xs font-black px-3 py-1.5 rounded-full">
                  {plan.badge}
                </div>
              )}

              <div className={`text-sm font-bold mb-1 ${plan.highlight ? 'text-orange-100' : 'text-orange-600'}`}>
                {plan.name}
              </div>
              <div className={`flex items-baseline gap-1 mb-1 ${plan.highlight ? 'text-white' : 'text-stone-900'}`}>
                <span className="text-4xl font-black">{plan.price}</span>
                {plan.price !== 'Custom' && <span className={`text-sm ${plan.highlight ? 'text-orange-100' : 'text-stone-500'}`}>/{plan.period}</span>}
              </div>
              <p className={`text-sm mb-5 ${plan.highlight ? 'text-orange-100' : 'text-stone-500'}`}>
                {plan.description}
              </p>

              <ul className="space-y-2.5 mb-6">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-2.5 text-sm">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                      plan.highlight ? 'bg-white/20' : 'bg-orange-50 border border-orange-200'
                    }`}>
                      <Check className={`w-3 h-3 ${plan.highlight ? 'text-white' : 'text-orange-600'}`} />
                    </div>
                    <span className={plan.highlight ? 'text-white/90' : 'text-stone-700'}>{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={plan.href}
                className={`flex items-center justify-center gap-2 w-full py-3 rounded-xl font-bold text-sm transition-all ${
                  plan.highlight
                    ? 'bg-white text-orange-600 hover:bg-orange-50 shadow-md'
                    : 'bg-gradient-to-r from-orange-500 to-amber-500 text-white hover:from-orange-600 hover:to-amber-600 shadow-md shadow-orange-500/20'
                }`}
              >
                {plan.cta}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
