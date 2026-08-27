import { Brain, Globe, Shield, FileText, Lock } from 'lucide-react';

const TRUST_ITEMS = [
  { icon: Brain, text: 'AI-powered document analysis' },
  { icon: Globe, text: 'Multi-jurisdiction support' },
  { icon: Shield, text: 'Secure document processing' },
  { icon: FileText, text: 'Plain-language explanations' },
  { icon: Lock, text: 'Privacy-focused architecture' },
];

export function TrustIndicators() {
  return (
    <section className="py-10 border-y border-slate-200/60 bg-white/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {TRUST_ITEMS.map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <item.icon size={18} className="text-indigo-soft" />
              <span className="text-sm font-medium text-slate-600">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
