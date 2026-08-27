import { motion } from 'framer-motion';
import { Lock, Shield, Eye, Trash2, FileLock2, KeyRound } from 'lucide-react';

const SECURITY_FEATURES = [
  {
    icon: Lock,
    title: 'Secure Document Processing',
    description: 'Your uploaded documents are processed through encrypted channels and stored securely.',
  },
  {
    icon: Eye,
    title: 'Private by Design',
    description: 'Your documents are only accessible to you. Other users cannot see or access your data.',
  },
  {
    icon: KeyRound,
    title: 'Protected Authentication',
    description: 'Account access is protected with industry-standard authentication practices.',
  },
  {
    icon: Trash2,
    title: 'You Control Your Data',
    description: 'Delete your documents and data at any time. You decide what stays and what goes.',
  },
  {
    icon: FileLock2,
    title: 'Sensitive Document Awareness',
    description: 'We clearly communicate our data practices so you can make informed decisions about what to upload.',
  },
  {
    icon: Shield,
    title: 'Transparent Privacy Practices',
    description: 'No hidden data practices. Read our Privacy Policy and Terms for full transparency.',
  },
];

export function SecuritySection() {
  return (
    <section id="security" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-indigo-soft uppercase tracking-wide">Security & Privacy</span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-midnight-500">
            Your documents deserve privacy
          </h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            We are committed to transparent, user-first data practices. No unsupported security claims — just clear,
            honest information about how your data is handled.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SECURITY_FEATURES.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.1 }}
              className="card p-6"
            >
              <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center mb-4">
                <feature.icon size={22} className="text-emerald-600" />
              </div>
              <h3 className="font-display font-semibold text-midnight-500 mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 max-w-3xl mx-auto">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 text-center">
            <p className="text-sm text-slate-500 leading-relaxed">
              <strong className="text-midnight-500">Important:</strong> Do not upload sensitive documents (such as
              passports, financial records with full account numbers, or documents containing personal health
              information) unless you are comfortable with the application's data practices. We recommend reviewing our{' '}
              <a href="#privacy" className="text-indigo-soft hover:underline">Privacy Policy</a> and{' '}
              <a href="#terms" className="text-indigo-soft hover:underline">Terms of Service</a> before uploading.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
