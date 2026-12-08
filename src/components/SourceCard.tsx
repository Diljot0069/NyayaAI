import { useState } from 'react';
import { ExternalLink, BookOpen, ChevronDown, ChevronUp, Quote } from 'lucide-react';
import type { LegalSource } from '@/types';

export function SourceCard({
  source,
  className = '',
}: {
  source: LegalSource;
  className?: string;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`bg-slate-50 rounded-xl border border-slate-200 hover:border-indigo-soft/30 transition-colors overflow-hidden ${className}`}
    >
      <div className="flex items-start gap-3 p-3.5">
        <div className="w-9 h-9 rounded-lg bg-indigo-soft/10 flex items-center justify-center flex-shrink-0">
          <BookOpen size={17} className="text-indigo-soft" />
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-midnight-500 leading-relaxed normal-case break-words">
            {source.title}
          </p>

          {source.year && (
            <p className="text-xs text-slate-400 mt-1">
              Judgment year: {source.year}
            </p>
          )}
        </div>

        {source.url && (
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-soft hover:text-indigo-600 flex-shrink-0 p-1"
            aria-label={`View source: ${source.title}`}
          >
            <ExternalLink size={16} />
          </a>
        )}

        {source.excerpt && (
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            className="text-slate-500 hover:text-indigo-soft flex-shrink-0 p-1"
            aria-label={expanded ? 'Collapse judgment passage' : 'Expand judgment passage'}
          >
            {expanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>
        )}
      </div>

      {expanded && source.excerpt && (
        <div className="border-t border-slate-200 bg-white px-4 py-4">
          <div className="flex items-center gap-2 mb-2">
            <Quote size={15} className="text-indigo-soft" />
            <p className="text-xs font-semibold text-slate-500">
              Retrieved judgment passage
            </p>
          </div>

          <p className="text-sm leading-7 text-slate-600 normal-case whitespace-pre-wrap">
            {source.excerpt}
          </p>

          <p className="text-xs text-slate-400 mt-3">
            Extracted from Nyaya AI's local judgment index. Verify the passage
            against the original judgment before relying on it.
          </p>
        </div>
      )}
    </div>
  );
}

export function SourceList({
  sources,
  className = '',
}: {
  sources: LegalSource[];
  className?: string;
}) {
  if (sources.length === 0) return null;

  return (
    <div className={`mt-4 space-y-2 ${className}`}>
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm font-semibold text-midnight-500">
          Legal sources
        </p>
        <span className="text-xs text-slate-400">
          {sources.length} {sources.length === 1 ? 'judgment' : 'judgments'}
        </span>
      </div>

      {sources.map((source, i) => (
        <SourceCard key={`${source.title}-${i}`} source={source} />
      ))}
    </div>
  );
}
