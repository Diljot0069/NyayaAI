import { motion } from 'framer-motion';
import {
  FileSearch,
  AlertTriangle,
  Languages,
  Gavel,
  Globe2,
  BookOpen,
  History,
  MessageSquareText,
} from 'lucide-react';

const FEATURES = [
  {
    icon: FileSearch,
    title: 'AI Document Analysis',
    description: 'Upload any legal document and let AI extract, understand, and analyze every important clause.',
  },
  {
    icon: AlertTriangle,
    title: 'Risk & Attention Detection',
    description: 'Automatically identify clauses that may deserve attention — financial, liability, termination, and more.',
  },
  {
    icon: Languages,
    title: 'Plain-English Explanations',
    description: 'Complex legal jargon translated into clear, simple language anyone can understand.',
  },
  {
    icon: Gavel,
    title: 'Legal Question Answering',
    description: 'Ask about laws, regulations, sections, and legal concepts across multiple jurisdictions.',
  },
  {
    icon: Globe2,
    title: 'Multi-Jurisdiction Support',
    description: 'Get answers tailored to India, the US, UK, Canada, Australia, and more — never assume jurisdiction.',
  },
  {
    icon: BookOpen,
    title: 'Source Citations',
    description: 'Every important legal claim links back to authoritative sources with verification dates.',
  },
  {
    icon: History,
    title: 'Document History',
    description: 'All your analyzed documents and conversations are saved and accessible anytime.',
  },
  {
    icon: MessageSquareText,
    title: 'AI-Powered Legal Chat',
    description: 'Have a natural conversation about your documents or any legal topic with context-aware AI.',
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-28 bg-slate-mist/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-indigo-soft uppercase tracking-wide">Features</span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-midnight-500">
            Everything you need to understand legal documents
          </h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            A comprehensive toolkit for document intelligence and legal information.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.1 }}
              className="card p-6 group"
            >
              <div className="w-11 h-11 rounded-xl bg-indigo-soft/10 flex items-center justify-center mb-4 group-hover:bg-gradient-brand group-hover:scale-110 transition-all duration-300">
                <feature.icon size={22} className="text-indigo-soft group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-display font-semibold text-midnight-500 mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
