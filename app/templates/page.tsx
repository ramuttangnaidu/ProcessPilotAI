'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Layers, ArrowRight, Building2, Users, ShoppingCart, Heart, Code, Scale, Megaphone } from 'lucide-react';

const TEMPLATES = [
  {
    id: 'employee-onboarding',
    name: 'Employee Onboarding',
    industry: 'Human Resources',
    icon: Users,
    color: 'bg-blue-50 text-blue-600 border-blue-100',
    description: 'Complete new hire onboarding process with equipment setup, training schedule, and 30-60-90 day milestones.',
    prompt: 'Employee onboarding process for new hires including equipment setup, system access provisioning, company orientation, department introductions, training schedule with 30-60-90 day milestones, buddy program assignment, and performance review setup.',
    tags: ['HR', 'Onboarding', 'Training'],
  },
  {
    id: 'customer-support-escalation',
    name: 'Customer Support Escalation',
    industry: 'Customer Service',
    icon: Building2,
    color: 'bg-green-50 text-green-600 border-green-100',
    description: 'Customer complaint escalation procedure with SLA requirements and multi-tier manager approval workflow.',
    prompt: 'Customer complaint escalation procedure for SaaS support team including ticket triage, severity classification, SLA requirements for each tier, escalation thresholds, manager notification process, resolution documentation, and customer communication templates.',
    tags: ['Support', 'Escalation', 'SLA'],
  },
  {
    id: 'financial-close',
    name: 'Monthly Financial Close',
    industry: 'Finance & Banking',
    icon: Building2,
    color: 'bg-orange-50 text-orange-600 border-orange-100',
    description: 'End-to-month financial close process with journal entries, reconciliations, and CFO sign-off.',
    prompt: 'Monthly financial close process for finance team including journal entry preparation, account reconciliations, intercompany eliminations, financial statement preparation, variance analysis, audit trail documentation, and CFO approval workflow.',
    tags: ['Finance', 'Accounting', 'Compliance'],
  },
  {
    id: 'product-release',
    name: 'Product Release & Deployment',
    industry: 'Technology',
    icon: Code,
    color: 'bg-violet-50 text-violet-600 border-violet-100',
    description: 'End-to-end software deployment process with QA checks, staging, and rollback procedures.',
    prompt: 'Product release and deployment process for engineering team including feature freeze, QA testing cycles, staging environment validation, performance testing, security review, release notes preparation, production deployment steps, monitoring setup, and rollback procedures.',
    tags: ['Engineering', 'DevOps', 'QA'],
  },
  {
    id: 'vendor-onboarding',
    name: 'Vendor Onboarding',
    industry: 'Operations',
    icon: ShoppingCart,
    color: 'bg-amber-50 text-amber-600 border-amber-100',
    description: 'Vendor evaluation, contract approval, and payment setup process with legal review.',
    prompt: 'Vendor onboarding and contract approval process including vendor evaluation criteria, security assessment, legal contract review, compliance verification, payment terms negotiation, system integration setup, and ongoing vendor performance monitoring.',
    tags: ['Procurement', 'Legal', 'Compliance'],
  },
  {
    id: 'incident-management',
    name: 'Incident Management',
    industry: 'Technology',
    icon: Building2,
    color: 'bg-red-50 text-red-600 border-red-100',
    description: 'IT incident response from detection through resolution and post-mortem analysis.',
    prompt: 'IT incident management process including incident detection and alerting, severity classification, incident commander assignment, communication protocols, escalation matrix, resolution steps, stakeholder updates, post-incident review, and lessons learned documentation.',
    tags: ['IT', 'Incident', 'DevOps'],
  },
  {
    id: 'content-review',
    name: 'Content Review & Approval',
    industry: 'Marketing & Advertising',
    icon: Megaphone,
    color: 'bg-pink-50 text-pink-600 border-pink-100',
    description: 'Marketing content creation, brand review, legal approval, and multi-channel publishing workflow.',
    prompt: 'Marketing content creation and approval process including brief creation, content development, brand guideline review, legal compliance check, stakeholder approvals, versioning, multi-channel publishing schedule, and performance tracking.',
    tags: ['Marketing', 'Content', 'Brand'],
  },
  {
    id: 'patient-intake',
    name: 'Patient Intake',
    industry: 'Healthcare',
    icon: Heart,
    color: 'bg-rose-50 text-rose-600 border-rose-100',
    description: 'Healthcare patient registration, insurance verification, and pre-appointment workflow.',
    prompt: 'Patient intake process for healthcare facility including patient registration, insurance verification, medical history collection, consent form signing, pre-appointment instructions, arrival check-in, vital signs measurement, and physician handoff protocol.',
    tags: ['Healthcare', 'Compliance', 'HIPAA'],
  },
  {
    id: 'legal-contract-review',
    name: 'Contract Review',
    industry: 'Legal',
    icon: Scale,
    color: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    description: 'Contract drafting, legal review, negotiation, and executive sign-off workflow.',
    prompt: 'Legal contract review and approval process including contract request intake, template selection, legal team review, risk assessment, negotiation tracking, revision management, approval hierarchy, digital signature process, and contract repository filing.',
    tags: ['Legal', 'Contracts', 'Compliance'],
  },
];

const INDUSTRY_COLORS: Record<string, string> = {
  'Human Resources': 'bg-blue-50 text-blue-700 border-blue-200',
  'Customer Service': 'bg-green-50 text-green-700 border-green-200',
  'Finance & Banking': 'bg-orange-50 text-orange-700 border-orange-200',
  'Technology': 'bg-violet-50 text-violet-700 border-violet-200',
  'Operations': 'bg-amber-50 text-amber-700 border-amber-200',
  'Marketing & Advertising': 'bg-pink-50 text-pink-700 border-pink-200',
  'Healthcare': 'bg-rose-50 text-rose-700 border-rose-200',
  'Legal': 'bg-indigo-50 text-indigo-700 border-indigo-200',
};

export default function TemplatesPage() {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold text-stone-900 mb-1 flex items-center gap-2">
          <Layers className="w-7 h-7 text-orange-500" />
          Templates
        </h1>
        <p className="text-stone-500">Pre-built SOP templates — click any to generate instantly with AI</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {TEMPLATES.map((template, i) => {
          const Icon = template.icon;
          return (
            <motion.div
              key={template.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl border border-stone-200 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-orange-200 transition-all duration-200 p-5 group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 ${template.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${INDUSTRY_COLORS[template.industry] ?? 'bg-stone-50 text-stone-600 border-stone-200'}`}>
                  {template.industry}
                </span>
              </div>

              <h3 className="font-bold text-stone-900 mb-1.5 group-hover:text-orange-600 transition-colors">
                {template.name}
              </h3>
              <p className="text-stone-500 text-sm leading-relaxed mb-4 line-clamp-2">
                {template.description}
              </p>

              <div className="flex items-center gap-1.5 mb-4">
                {template.tags.map(tag => (
                  <span key={tag} className="text-xs bg-stone-100 text-stone-600 px-2 py-0.5 rounded-full font-medium">
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href={`/generate?template=${encodeURIComponent(template.prompt)}`}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold text-sm hover:from-orange-600 hover:to-amber-600 transition-all shadow-sm shadow-orange-500/20 group-hover:shadow-orange-500/30"
              >
                Use Template
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
