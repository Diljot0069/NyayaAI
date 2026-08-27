import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Sparkles, AlertTriangle, ShieldCheck } from 'lucide-react';

const STEPS = [
  {
    label: 'Automatic Renewal',
    risk: 'Potential Risk',
    explanation: 'Broad renewal clause may bind you for an additional 12 months if you miss the 60-day notice deadline.',
    color: 'rose',
  },
  {
    label: 'Late Payment Fee',
    risk: 'Financial Risk',
    explanation: '₹500 per day after a 5-day grace period. Over a month, penalties could reach ₹15,000.',
    color: 'amber',
  },
  {
    label: 'Tenant Repair Responsibility',
    risk: 'Liability Risk',
    explanation: 'Tenant bears all repair costs including structural — unusually broad for a residential lease.',
    color: 'orange',
  },
];

const colorMap: Record<string, { bg: string; text: string; border: string; dot: string }> = {
  rose: { bg: 'bg-rose-50', text: 'text-rose-600', border: 'border-rose-200', dot: 'bg-rose-500' },
  amber: { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-200', dot: 'bg-amber-500' },
  orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-200', dot: 'bg-orange-500' },
};

export function AIVisualization() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % STEPS.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const current = STEPS[step];
  const colors = colorMap[current.color];

  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Floating particles background */}
      <div className="absolute inset-0 -z-10">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-indigo-soft/30"
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 53) % 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.2, 0.6, 0.2],
            }}
            transition={{
              duration: 4 + (i % 3),
              repeat: Infinity,
              delay: i * 0.3,
            }}
          />
        ))}
      </div>

      {/* Neural network lines */}
      <svg className="absolute inset-0 -z-10 w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366F1" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#67E8F9" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        {[...Array(5)].map((_, i) => (
          <motion.line
            key={i}
            x1={`${10 + i * 20}%`}
            y1="10%"
            x2={`${30 + i * 15}%`}
            y2="90%"
            stroke="url(#lineGrad)"
            strokeWidth="1"
            animate={{ opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
          />
        ))}
      </svg>

      {/* Document card */}
      <motion.div
        className="glass rounded-2xl p-5 shadow-2xl shadow-indigo-soft/10"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Document header */}
        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-200">
          <div className="w-8 h-8 rounded-lg bg-gradient-brand flex items-center justify-center">
            <FileText size={16} className="text-white" />
          </div>
          <div>
            <p className="text-xs font-semibold text-midnight-500">Lease Agreement.pdf</p>
            <p className="text-[10px] text-slate-400">Page 2 of 4 · Analyzing...</p>
          </div>
          <div className="ml-auto flex items-center gap-1">
            <Sparkles size={14} className="text-indigo-soft animate-pulse-soft" />
          </div>
        </div>

        {/* Document text lines */}
        <div className="space-y-2 mb-4">
          {[0.95, 0.8, 0.88, 0.7, 0.6].map((width, i) => (
            <motion.div
              key={i}
              className="h-2 rounded-full bg-slate-200"
              style={{ width: `${width * 100}%` }}
              animate={{ opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>

        {/* Highlighted clause */}
        <motion.div
          className={`rounded-lg p-3 ${colors.bg} ${colors.border} border`}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          key={step}
        >
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-2 h-2 rounded-full ${colors.dot} animate-pulse`} />
            <span className={`text-xs font-semibold ${colors.text}`}>{current.risk}</span>
          </div>
          <p className="text-xs font-medium text-midnight-500 mb-1">{current.label}</p>
          <p className="text-[11px] text-slate-600 leading-relaxed">{current.explanation}</p>
        </motion.div>
      </motion.div>

      {/* Analysis badge */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="absolute -bottom-4 -right-4 glass rounded-xl px-3 py-2 shadow-lg flex items-center gap-2"
        >
          <ShieldCheck size={16} className="text-emerald-500" />
          <span className="text-xs font-medium text-midnight-500">Clause #{step + 1} flagged</span>
        </motion.div>
      </AnimatePresence>

      {/* AI indicator */}
      <motion.div
        className="absolute -top-3 -left-3 glass rounded-xl px-3 py-2 shadow-lg flex items-center gap-2"
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="relative">
          <Sparkles size={16} className="text-indigo-soft" />
          <div className="absolute inset-0 rounded-full bg-indigo-soft/20 animate-ping" />
        </div>
        <span className="text-xs font-medium text-midnight-500">AI Analysis</span>
      </motion.div>
    </div>
  );
}
