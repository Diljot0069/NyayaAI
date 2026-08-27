import { ShieldAlert, Info } from 'lucide-react';
import { DISCLAIMER_TEXT } from '@/types';

interface DisclaimerProps {
  variant?: 'compact' | 'full' | 'banner';
  className?: string;
  text?: string;
}

export function Disclaimer({ variant = 'compact', className = '', text = DISCLAIMER_TEXT }: DisclaimerProps) {
  if (variant === 'banner') {
    return (
      <div className={`bg-amber-50 border border-amber-200 px-4 py-2.5 rounded-xl flex items-start gap-2.5 ${className}`}>
        <ShieldAlert size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
        <p className="text-xs text-amber-800 leading-relaxed">{text}</p>
      </div>
    );
  }

  if (variant === 'full') {
    return (
      <div className={`bg-slate-50 border border-slate-200 rounded-xl p-4 ${className}`}>
        <div className="flex items-start gap-2.5">
          <Info size={16} className="text-slate-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold text-slate-500 mb-1">AI Legal Information Disclaimer</p>
            <p className="text-xs text-slate-500 leading-relaxed">{text}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-start gap-1.5 ${className}`}>
      <Info size={12} className="text-slate-400 flex-shrink-0 mt-0.5" />
      <p className="text-[11px] text-slate-400 leading-relaxed">
        AI-generated legal information. Not legal advice. Consult a qualified professional.
      </p>
    </div>
  );
}
