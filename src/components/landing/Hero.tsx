import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, MessageSquare, ArrowRight } from 'lucide-react';
import { AIVisualization } from '@/components/AIVisualization';

export function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-grid" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-brand-soft rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left: Text */}
          <div className="text-center lg:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-midnight-500 leading-tight tracking-tight text-balance"
            >
              Understand the law.
              <br />
              <span className="gradient-text">Before you sign.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg text-slate-600 leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              Analyze legal documents, uncover risky clauses, and ask questions about laws across jurisdictions — all
              with an AI legal assistant designed to make complex legal information easier to understand.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
            >
              <button onClick={() => navigate('/signup')} className="btn-primary text-base px-7 py-3.5">
                <FileText size={18} />
                Analyze a Document
              </button>
              <button onClick={() => navigate('/signup')} className="btn-secondary text-base px-7 py-3.5">
                <MessageSquare size={18} />
                Ask a Legal Question
              </button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-4 text-xs text-slate-400"
            >
              No credit card required. Your documents are processed securely.
            </motion.p>
          </div>

          {/* Right: AI Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative flex justify-center lg:justify-end"
          >
            <AIVisualization />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:block"
      >
        <div className="flex flex-col items-center gap-1 text-slate-400">
          <span className="text-xs">Scroll to explore</span>
          <ArrowRight size={16} className="rotate-90 animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
}
