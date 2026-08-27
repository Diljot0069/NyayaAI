import { ExternalLink } from 'lucide-react';
import type { LegalSource } from '@/types';

export function SourceCard({ source, className = '' }: { source: LegalSource; className?: string }) {
  return (
    <div className={`flex items-start gap-2.5 px-3 py-2.5 bg-slate-50 rounded-lg border border-slate-100 ${className}`}>
      <div className="w-1.5 h-1.5 rounded-full bg-indigo-soft mt-1.5 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-midnight-500 truncate">{source.title}</p>
        {source.lastVerified && (
          <p className="text-xs text-slate-400 mt-0.5">Last verified: {source.lastVerified}</p>
        )}
      </div>
      {source.url && (
        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-soft hover:text-indigo-600 flex-shrink-0 mt-0.5"
          aria-label={`View source: ${source.title}`}
        >
          <ExternalLink size={14} />
        </a>
      )}
    </div>
  );
}

export function SourceList({ sources, className = '' }: { sources: LegalSource[]; className?: string }) {
  if (sources.length === 0) return null;
  return (
    <div className={`space-y-2 ${className}`}>
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Sources</p>
      {sources.map((source, i) => (
        <SourceCard key={i} source={source} />
      ))}
    </div>
  );
}
