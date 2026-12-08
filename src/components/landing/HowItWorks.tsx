import { motion } from 'framer-motion';
import { Upload, Brain, MessageSquare } from 'lucide-react';

const STEPS = [
  {
    icon: Upload,
    title: 'Upload',
    description: 'Upload your legal document — a contract, lease, agreement, or policy. We support PDF and image formats.',
    color: 'from-indigo-soft to-lavender-soft',
  },
  {
    icon: Brain,
    title: 'Understand',
    description: 'Nyaya AI analyzes the document, identifies important clauses, flags potential concerns, and explains everything in plain language.',
    color: 'from-lavender-soft to-cyan-accent',
  },
  {
    icon: MessageSquare,
    title: 'Ask',
    description: 'Ask follow-up questions about the document or general legal questions across jurisdictions. Get sourced, structured answers.',
    color: 'from-cyan-accent to-blue-mist',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-indigo-soft uppercase tracking-wide">How It Works</span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-midnight-500">
            Three steps to clarity
          </h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            From upload to understanding in minutes. No legal expertise required.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {STEPS.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative"
            >
              <div className="card p-8 h-full">
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-5 shadow-lg`}>
                  <step.icon size={26} className="text-white" />
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-4xl font-bold text-slate-200">{i + 1}</span>
                  <h3 className="font-display text-xl font-bold text-midnight-500">{step.title}</h3>
                </div>
                <p className="text-slate-600 leading-relaxed">{step.description}</p>
              </div>

              {/* Connector arrow */}
              {i < STEPS.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 z-10">
                  <div className="w-8 h-0.5 bg-gradient-to-r from-indigo-soft/40 to-transparent" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
