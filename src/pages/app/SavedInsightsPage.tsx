import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bookmark, Search, Globe, FileText, Trash2 } from 'lucide-react';
import { DEMO_INSIGHTS } from '@/lib/demo-data';
import { SourceList } from '@/components/SourceCard';

export function SavedInsightsPage() {
  const [search, setSearch] = useState('');
  const [insights, setInsights] = useState(DEMO_INSIGHTS);

  const filtered = insights.filter(
    (i) =>
      i.question.toLowerCase().includes(search.toLowerCase()) ||
      i.answer.toLowerCase().includes(search.toLowerCase())
  );

  function removeInsight(id: string) {
    setInsights((prev) => prev.filter((i) => i.id !== id));
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-midnight-500 mb-2">Saved Insights</h1>
        <p className="text-slate-500">Important AI findings you've saved for later reference.</p>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search saved insights..."
          className="input-field pl-11"
        />
      </div>

      {/* Insights */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-100 mb-4">
            <Bookmark size={28} className="text-slate-400" />
          </div>
          <h3 className="font-display font-semibold text-midnight-500 mb-1">No saved insights</h3>
          <p className="text-sm text-slate-500">Save important AI findings from your conversations to find them here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((insight, i) => (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="card p-5"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex-1">
                  <h3 className="font-medium text-midnight-500 mb-1">{insight.question}</h3>
                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Globe size={12} />
                      {insight.jurisdiction}
                    </span>
                    <span>{insight.date}</span>
                    {insight.documentName && (
                      <span className="flex items-center gap-1">
                        <FileText size={12} />
                        {insight.documentName}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => removeInsight(insight.id)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed mb-3">{insight.answer}</p>

              {insight.sources && insight.sources.length > 0 && (
                <SourceList sources={insight.sources} />
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
