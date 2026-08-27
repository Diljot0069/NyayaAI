import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FileText, MessageSquare, ArrowRight } from 'lucide-react';

export function FinalCTA() {
  const navigate = useNavigate();

  return (
    <section className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-brand-soft" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gradient-brand opacity-10 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="font-display text-3xl sm:text-5xl font-bold text-midnight-500 leading-tight text-balance"
        >
          Don't sign what you don't understand.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto"
        >
          Let AI help you understand the important parts before you make your next legal decision.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 flex flex-col sm:flex-row gap-3 justify-center"
        >
          <button onClick={() => navigate('/signup')} className="btn-primary text-base px-7 py-3.5">
            <FileText size={18} />
            Analyze Your Document
          </button>
          <button onClick={() => navigate('/signup')} className="btn-secondary text-base px-7 py-3.5">
            <MessageSquare size={18} />
            Ask a Legal Question
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-4 text-xs text-slate-400 flex items-center justify-center gap-1.5"
        >
          <ArrowRight size={12} />
          Free to start. No credit card required.
        </motion.p>
      </div>
    </section>
  );
}
