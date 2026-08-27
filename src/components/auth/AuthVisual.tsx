import { motion } from 'framer-motion';
import { Scale, Sparkles, FileText, Shield } from 'lucide-react';

export function AuthVisual() {
  return (
    <div className="relative h-full bg-midnight-500 overflow-hidden flex items-center justify-center p-8">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-midnight" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-soft/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-lavender-soft/15 rounded-full blur-3xl" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-dots opacity-30" />

      {/* Floating elements */}
      <motion.div
        className="absolute top-12 left-12 glass-dark rounded-xl p-4 w-48"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="flex items-center gap-2 mb-2">
          <FileText size={16} className="text-blue-mist" />
          <span className="text-xs text-white/80">Contract.pdf</span>
        </div>
        <div className="space-y-1.5">
          <div className="h-1.5 bg-white/10 rounded-full w-full" />
          <div className="h-1.5 bg-white/10 rounded-full w-3/4" />
          <div className="h-1.5 bg-rose-400/40 rounded-full w-2/3" />
        </div>
      </motion.div>

      <motion.div
        className="absolute bottom-16 right-12 glass-dark rounded-xl p-4 w-52"
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <div className="flex items-center gap-2 mb-2">
          <Sparkles size={16} className="text-cyan-accent" />
          <span className="text-xs text-white/80">AI Analysis</span>
        </div>
        <div className="space-y-1.5">
          <div className="h-1.5 bg-emerald-400/40 rounded-full w-full" />
          <div className="h-1.5 bg-amber-400/40 rounded-full w-4/5" />
          <div className="h-1.5 bg-white/10 rounded-full w-3/5" />
        </div>
      </motion.div>

      {/* Center logo */}
      <div className="relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-brand shadow-2xl shadow-indigo-soft/30 mb-6"
        >
          <div className="relative">
            <Scale size={36} className="text-white" strokeWidth={2} />
            <Sparkles size={18} className="text-white/80 absolute -top-1 -right-2" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-display text-3xl font-bold text-white mb-3"
        >
          Nyaya <span className="gradient-text">AI</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-white/60 text-sm max-w-xs mx-auto leading-relaxed"
        >
          Understand the law. Understand your rights. Your intelligent legal companion for documents, contracts, and
          legal questions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 flex items-center justify-center gap-2 text-white/40 text-xs"
        >
          <Shield size={14} />
          <span>Secure · Private · Intelligent</span>
        </motion.div>
      </div>
    </div>
  );
}
