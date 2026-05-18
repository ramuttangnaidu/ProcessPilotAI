'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Zap, Loader2, Sparkles, ChevronDown, FileText, Layers, CheckCircle, Clock, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { INDUSTRIES } from '@/lib/utils';
import type { SOPContent } from '@/types';
import { SOPViewer } from '@/components/sop/SOPViewer';
import { saveSOP, type StoredSOP } from '@/lib/storage';

type State = 'idle' | 'generating' | 'done' | 'error' | 'rateLimit';

const EXAMPLE_PROMPTS = [
  'Employee onboarding for new software engineers — equipment setup, system access, training schedule, 30-60-90 day milestones',
  'Customer complaint escalation for SaaS support team with SLA requirements and manager approval workflow',
  'Monthly financial close process including journal entries, reconciliations, and CFO sign-off',
  'Product release and deployment with QA checks, staging approval, and rollback procedures',
  'Vendor onboarding and contract approval including legal review, security assessment, and payment setup',
];

const GENERATION_STEPS = [
  'Analyzing your process requirements...',
  'Structuring step-by-step procedures...',
  'Defining roles & responsibilities...',
  'Generating checklists & KPIs...',
  'Building approval workflow...',
  'Applying compliance framework...',
  'Finalizing enterprise-grade SOP...',
];

function CountdownBanner({ seconds, onRetry }: { seconds: number; onRetry: () => void }) {
  const [remaining, setRemaining] = useState(seconds);
  const firedRef = useRef(false);

  useEffect(() => {
    firedRef.current = false;
    setRemaining(seconds);
  }, [seconds]);

  useEffect(() => {
    if (remaining <= 0) {
      if (!firedRef.current) {
        firedRef.current = true;
        onRetry(); // auto-retry once countdown hits 0
      }
      return;
    }
    const t = setTimeout(() => setRemaining(r => r - 1), 1000);
    return () => clearTimeout(t);
  }, [remaining, onRetry]);

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-5 bg-amber-50 rounded-2xl border border-amber-200 flex items-center gap-4"
    >
      <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-200 flex items-center justify-center flex-shrink-0">
        <Clock className="w-5 h-5 text-amber-600" />
      </div>
      <div className="flex-1">
        <div className="font-bold text-amber-800 text-sm">AI Rate Limit — Auto-retrying</div>
        <div className="text-amber-700 text-xs mt-0.5">
          {remaining > 0
            ? `Waiting ${remaining}s then retrying automatically...`
            : 'Retrying now...'}
        </div>
      </div>
      {remaining > 0 && (
        <button
          onClick={onRetry}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-white font-bold text-sm hover:bg-amber-600 transition-colors"
        >
          <RefreshCw className="w-4 h-4" />
          Retry Now
        </button>
      )}
    </motion.div>
  );
}

function GeneratePageInner() {
  const searchParams = useSearchParams();
  const templateParam = searchParams.get('template');

  const [description, setDescription] = useState(templateParam ? decodeURIComponent(templateParam) : '');
  const [industry, setIndustry] = useState('');
  const [state, setState] = useState<State>('idle');
  const [generatedSOP, setGeneratedSOP] = useState<SOPContent | null>(null);
  const [savedSOP, setSavedSOP] = useState<StoredSOP | null>(null);
  const [fromTemplate, setFromTemplate] = useState(!!templateParam);
  const [generationTime, setGenerationTime] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [retryAfter, setRetryAfter] = useState(0);
  const stepTimer = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastDescription = useRef('');
  const lastIndustry = useRef('');

  useEffect(() => {
    if (templateParam) {
      setDescription(decodeURIComponent(templateParam));
      setFromTemplate(true);
      setState('idle');
      setGeneratedSOP(null);
    }
  }, [templateParam]);

  const handleGenerate = async (overrideDesc?: string, overrideInd?: string) => {
    const desc = overrideDesc ?? description;
    const ind = overrideInd ?? industry;

    if (!desc.trim() || desc.length < 10) {
      toast.error('Please provide a more detailed description (min 10 chars)');
      return;
    }

    lastDescription.current = desc;
    lastIndustry.current = ind;

    setState('generating');
    setGeneratedSOP(null);
    setSavedSOP(null);
    setStepIdx(0);
    const t0 = Date.now();

    // Rotate through steps during generation
    stepTimer.current = setInterval(() => {
      setStepIdx(i => (i + 1) % GENERATION_STEPS.length);
    }, 1800);

    try {
      const res = await fetch('/api/generate-sop', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description: desc, industry: ind }),
      });

      clearInterval(stepTimer.current!);
      const data = await res.json();

      if (res.status === 429) {
        setState('rateLimit');
        setRetryAfter(data.retryAfter ?? 45);
        toast.error('AI rate limit reached — auto-retrying shortly');
        return;
      }

      if (!res.ok) throw new Error(data.error || 'Generation failed');

      const elapsed = Math.round((Date.now() - t0) / 1000);
      setGenerationTime(elapsed);
      setGeneratedSOP(data.sop);
      const saved = saveSOP(data.sop);
      setSavedSOP(saved);
      setState('done');
      toast.success(`✨ SOP generated in ${elapsed}s and saved!`);
    } catch (err) {
      clearInterval(stepTimer.current!);
      setState('error');
      const msg = err instanceof Error ? err.message : 'Failed to generate SOP';
      toast.error(msg);
    }
  };

  const handleReset = () => {
    setState('idle');
    setGeneratedSOP(null);
    setSavedSOP(null);
    setDescription('');
    setFromTemplate(false);
  };

  const handleRetryFromRateLimit = () => {
    handleGenerate(lastDescription.current, lastIndustry.current);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-black text-stone-900 mb-1 flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg shadow-orange-500/25">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            AI SOP Generator
          </h1>
          <p className="text-stone-500 ml-13">Describe your process and get a complete SOP in seconds</p>
        </div>
        {state === 'done' && (
          <button onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-stone-200 text-stone-600 hover:text-orange-600 hover:border-orange-200 transition-all text-sm font-semibold shadow-sm">
            Generate Another
          </button>
        )}
      </motion.div>

      {/* Template loaded banner */}
      <AnimatePresence>
        {fromTemplate && state === 'idle' && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="flex items-center gap-3 p-4 bg-orange-50 rounded-2xl border border-orange-200">
            <Layers className="w-4 h-4 text-orange-500 flex-shrink-0" />
            <div className="flex-1">
              <div className="text-orange-700 font-bold text-sm">Template pre-loaded</div>
              <div className="text-stone-500 text-xs">Review the prompt below, then click Generate</div>
            </div>
            <button onClick={() => { setFromTemplate(false); setDescription(''); }} className="text-stone-400 hover:text-stone-600 text-xs transition-colors font-medium">Clear</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Rate limit banner */}
      <AnimatePresence>
        {state === 'rateLimit' && (
          <CountdownBanner seconds={retryAfter} onRetry={handleRetryFromRateLimit} />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {state !== 'done' && (
          <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5">

            {/* Input card */}
            <div className="bg-white rounded-2xl border border-stone-200 shadow-sm p-6">
              {/* Industry select */}
              <div className="mb-5">
                <label className="block text-sm font-bold text-stone-700 mb-2">
                  Industry <span className="text-stone-400 font-normal">(optional)</span>
                </label>
                <div className="relative">
                  <select
                    value={industry}
                    onChange={e => setIndustry(e.target.value)}
                    className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 text-stone-700 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all text-sm appearance-none cursor-pointer font-medium"
                  >
                    <option value="">Select your industry...</option>
                    {INDUSTRIES.map(ind => <option key={ind} value={ind}>{ind}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
                </div>
              </div>

              {/* Description textarea */}
              <div className="mb-5">
                <label className="block text-sm font-bold text-stone-700 mb-2">
                  Process Description <span className="text-red-400">*</span>
                </label>
                <textarea
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Describe your business process in detail. Include departments, key steps, approval requirements, tools used, and compliance requirements..."
                  rows={6}
                  className="w-full bg-white border border-stone-200 rounded-xl px-4 py-3 text-stone-800 placeholder-stone-400 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition-all text-sm resize-none leading-relaxed"
                />
                <div className="flex justify-between mt-1.5">
                  <span className="text-stone-400 text-xs">Min. 10 characters for best results</span>
                  <span className={`text-xs font-semibold ${description.length >= 10 ? 'text-orange-500' : 'text-stone-400'}`}>
                    {description.length} chars
                  </span>
                </div>
              </div>

              {/* Generate button */}
              <motion.button
                onClick={() => handleGenerate()}
                disabled={state === 'generating' || description.length < 10}
                whileHover={description.length >= 10 && state !== 'generating' ? { scale: 1.01 } : {}}
                whileTap={description.length >= 10 && state !== 'generating' ? { scale: 0.99 } : {}}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-black hover:from-orange-600 hover:to-amber-600 transition-all shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 disabled:opacity-50 disabled:cursor-not-allowed text-base"
              >
                {state === 'generating' ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Generating your SOP...</>
                ) : (
                  <><Zap className="w-5 h-5" /> Generate SOP with AI</>
                )}
              </motion.button>
            </div>

            {/* Generation animation */}
            <AnimatePresence>
              {state === 'generating' && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-white rounded-2xl border border-orange-100 shadow-sm overflow-hidden"
                >
                  <div className="p-8">
                    <div className="flex flex-col items-center text-center">
                      {/* Pulsing orb */}
                      <div className="relative mb-6">
                        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-2xl shadow-orange-500/30">
                          <Sparkles className="w-10 h-10 text-white" />
                        </div>
                        <div className="absolute inset-0 rounded-3xl bg-orange-400/20 animate-ping" />
                        <div className="absolute inset-0 rounded-3xl bg-orange-400/10 animate-ping" style={{ animationDelay: '0.3s' }} />
                      </div>

                      <h3 className="text-stone-900 font-black text-xl mb-2">AI is crafting your SOP</h3>
                      <p className="text-stone-500 text-sm mb-8 max-w-sm leading-relaxed">
                        Google Gemini is analyzing your process and generating a comprehensive enterprise-grade SOP...
                      </p>

                      {/* Current step */}
                      <div className="w-full max-w-sm">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={stepIdx}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            className="flex items-center gap-3 p-3 bg-orange-50 rounded-xl border border-orange-100 mb-4"
                          >
                            <div className="w-5 h-5 border-2 border-orange-500 border-t-transparent rounded-full animate-spin flex-shrink-0" />
                            <span className="text-orange-700 text-sm font-semibold">{GENERATION_STEPS[stepIdx]}</span>
                          </motion.div>
                        </AnimatePresence>

                        {/* Progress bar */}
                        <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gradient-to-r from-orange-500 to-amber-500 rounded-full"
                            animate={{ width: `${((stepIdx + 1) / GENERATION_STEPS.length) * 100}%` }}
                            transition={{ duration: 1.5, ease: 'easeOut' }}
                          />
                        </div>
                        <div className="text-stone-400 text-xs text-right mt-1">
                          Step {stepIdx + 1} of {GENERATION_STEPS.length}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Example prompts */}
            {state === 'idle' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                className="bg-white rounded-2xl border border-stone-200 shadow-sm p-5">
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="w-4 h-4 text-stone-400" />
                  <h3 className="text-stone-500 text-sm font-bold">Example prompts — click to use instantly</h3>
                </div>
                <div className="space-y-2">
                  {EXAMPLE_PROMPTS.map((prompt, i) => (
                    <motion.button
                      key={i}
                      whileHover={{ x: 4 }}
                      onClick={() => { setDescription(prompt); setFromTemplate(false); }}
                      className="w-full text-left px-4 py-3 rounded-xl bg-stone-50 hover:bg-orange-50 border border-stone-100 hover:border-orange-200 text-stone-600 hover:text-stone-800 text-sm transition-all leading-relaxed group"
                    >
                      <span className="text-orange-400 font-bold mr-2 group-hover:text-orange-500">→</span>
                      {prompt}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* SOP Result */}
        {state === 'done' && generatedSOP && (
          <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3 mb-6 p-4 bg-green-50 rounded-2xl border border-green-200">
              <div className="w-9 h-9 rounded-xl bg-green-100 border border-green-200 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <div className="text-green-700 font-bold text-sm">SOP Generated Successfully</div>
                <div className="text-stone-500 text-xs mt-0.5">
                  Generated in {generationTime}s · Auto-saved to browser
                  {savedSOP && <span className="ml-1 text-stone-400">· ID: {savedSOP.id.slice(0, 12)}...</span>}
                </div>
              </div>
            </div>
            <SOPViewer sop={generatedSOP} sopId={savedSOP?.id ?? null} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function GeneratePage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-64">
        <div className="w-8 h-8 border-2 border-orange-400 border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <GeneratePageInner />
    </Suspense>
  );
}
