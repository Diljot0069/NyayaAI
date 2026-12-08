import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bookmark,
  Search,
  Globe,
  FileText,
  Trash2,
  Sparkles,
  ShieldCheck,
  Scale,
  CalendarDays,
  X,
  BookOpen,
  ArrowUpRight,
  BookmarkCheck,
} from 'lucide-react';
import { DEMO_INSIGHTS } from '@/lib/demo-data';
import { SourceList } from '@/components/SourceCard';

export function SavedInsightsPage() {
  const [search, setSearch] = useState('');
  const [insights, setInsights] = useState(DEMO_INSIGHTS);

  const jurisdictions = useMemo(
    () => new Set(insights.map((i) => i.jurisdiction)).size,
    [insights]
  );

  const filtered = insights.filter(
    (i) =>
      i.question.toLowerCase().includes(search.toLowerCase()) ||
      i.answer.toLowerCase().includes(search.toLowerCase()) ||
      i.jurisdiction.toLowerCase().includes(search.toLowerCase()) ||
      (i.documentName || '').toLowerCase().includes(search.toLowerCase())
  );

  function removeInsight(id: string) {
    setInsights((prev) => prev.filter((i) => i.id !== id));
  }

  return (
    <div className="min-h-full bg-[#f8f7f3]">
      <div className="mx-auto max-w-[1250px] px-5 py-8 sm:px-8 lg:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#eadfc9] bg-[#f8f0e3] px-3 py-1.5">
            <BookmarkCheck size={13} className="text-[#a87932]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#986c28]">
              Your knowledge library
            </span>
          </div>

          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#211f1b] sm:text-4xl">
                Saved Insights
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#817a70] sm:text-base">
                Keep important legal explanations, research findings and
                useful answers close at hand.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#8e867a]">
              <ShieldCheck size={16} className="text-[#a87932]" />
              Your personal legal knowledge library
            </div>
          </div>
        </motion.div>

        {/* Statistics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <StatCard
            icon={Bookmark}
            label="Saved insights"
            value={insights.length}
            description="Your bookmarked findings"
            tone="gold"
          />
          <StatCard
            icon={Globe}
            label="Jurisdictions"
            value={jurisdictions}
            description="Legal regions represented"
            tone="green"
          />
          <StatCard
            icon={BookOpen}
            label="With legal sources"
            value={insights.filter((i) => i.sources?.length).length}
            description="Insights with references"
            tone="blue"
          />
        </div>

        {/* Search */}
        <section className="mb-6">
          <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-xl font-bold text-[#25221e]">
                Your saved knowledge
              </h2>
              <p className="mt-1 text-xs text-[#91897e]">
                Search and revisit your important legal findings.
              </p>
            </div>
            <span className="text-xs text-[#91897e]">
              {filtered.length} {filtered.length === 1 ? 'insight' : 'insights'} found
            </span>
          </div>

          <div className="relative rounded-2xl border border-[#e9e2d7] bg-white p-3 shadow-[0_4px_18px_rgba(30,25,15,0.025)]">
            <Search
              size={18}
              className="absolute left-7 top-1/2 -translate-y-1/2 text-[#a39b8f]"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions, answers, documents or jurisdictions..."
              className="h-12 w-full rounded-xl border border-[#e9e3d9] bg-[#faf9f6] pl-11 pr-11 text-sm text-[#302c27] outline-none transition-all placeholder:text-[#aaa398] focus:border-[#c5a16a] focus:bg-white focus:ring-4 focus:ring-[#c5a16a]/10"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="absolute right-7 top-1/2 -translate-y-1/2 text-[#a39b8f] hover:text-[#302c27]"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </section>

        {/* Insights */}
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-[#e9e2d7] bg-white px-5 py-20 text-center shadow-sm"
          >
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f8f0e3] text-[#a87932]">
              {search ? <Search size={27} /> : <Bookmark size={27} />}
            </div>

            <h3 className="font-display text-lg font-bold text-[#302c27]">
              {search ? 'No matching insights' : 'Your library is waiting'}
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#91897e]">
              {search
                ? 'Try different keywords or clear your search to see all saved insights.'
                : 'Save useful answers from your NyayaAI conversations and they will appear here for future reference.'}
            </p>

            {search && (
              <button
                onClick={() => setSearch('')}
                className="mt-5 rounded-xl bg-[#211f1b] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#39342d]"
              >
                Clear search
              </button>
            )}
          </motion.div>
        ) : (
          <div className="grid gap-5">
            <AnimatePresence mode="popLayout">
              {filtered.map((insight, i) => (
                <motion.article
                  key={insight.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.3, delay: i * 0.045 }}
                  className="group overflow-hidden rounded-2xl border border-[#e9e2d7] bg-white shadow-[0_5px_20px_rgba(30,25,15,0.025)] transition-all duration-300 hover:border-[#d5c3a3] hover:shadow-[0_12px_30px_rgba(30,25,15,0.06)]"
                >
                  {/* Card top */}
                  <div className="flex items-start justify-between gap-4 border-b border-[#eee9e0] bg-[#fbfaf7] px-5 py-4 sm:px-6">
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#211f1b] text-[#e7bd73] shadow-sm">
                        <BookmarkCheck size={19} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-[#a87932]">
                          Saved legal insight
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-[#91897e]">
                          <span className="inline-flex items-center gap-1.5">
                            <Globe size={12} />
                            {insight.jurisdiction}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDays size={12} />
                            {insight.date}
                          </span>
                          {insight.documentName && (
                            <span className="inline-flex items-center gap-1.5">
                              <FileText size={12} />
                              {insight.documentName}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => removeInsight(insight.id)}
                      title="Remove saved insight"
                      aria-label="Remove saved insight"
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#aaa398] transition-all hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>

                  {/* Question and answer */}
                  <div className="p-5 sm:p-6">
                    <div className="mb-4">
                      <div className="mb-2 flex items-center gap-2">
                        <Sparkles size={14} className="text-[#b48742]" />
                        <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#a87932]">
                          Original question
                        </span>
                      </div>

                      <h3 className="font-display text-lg font-bold leading-7 text-[#302c27]">
                        {insight.question}
                      </h3>
                    </div>

                    <div className="rounded-xl border border-[#eee5d5] bg-[#faf7f0] p-4 sm:p-5">
                      <div className="mb-3 flex items-center gap-2">
                        <Scale size={15} className="text-[#a87932]" />
                        <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#986c28]">
                          NyayaAI explanation
                        </span>
                      </div>

                      <p className="whitespace-pre-line text-sm leading-7 text-[#625c52]">
                        {insight.answer}
                      </p>
                    </div>

                    {insight.sources && insight.sources.length > 0 && (
                      <div className="mt-5 border-t border-[#eee9e0] pt-5">
                        <div className="mb-3 flex items-center gap-2">
                          <BookOpen size={15} className="text-[#a87932]" />
                          <h4 className="text-sm font-bold text-[#302c27]">
                            Legal references
                          </h4>
                          <span className="ml-auto text-[10px] text-[#aaa398]">
                            {insight.sources.length} sources
                          </span>
                        </div>
                        <SourceList sources={insight.sources} />
                      </div>
                    )}
                  </div>

                  {/* Card footer */}
                  <div className="flex items-center justify-between border-t border-[#eee9e0] px-5 py-3 sm:px-6">
                    <span className="inline-flex items-center gap-1.5 text-[10px] text-[#91897e]">
                      <ShieldCheck size={13} className="text-[#a87932]" />
                      Saved for future reference
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#a87932]">
                      Saved insight
                      <Bookmark size={12} />
                    </span>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[#e9e3d9] pt-5 sm:flex-row">
          <div className="flex items-center gap-2 text-[11px] text-[#969087]">
            <ShieldCheck size={14} className="text-[#a87932]" />
            Your personal legal knowledge library
          </div>
          <p className="text-[10px] text-[#aaa398]">
            Verify important legal information against authoritative sources.
          </p>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  description,
  tone,
}: {
  icon: React.ElementType;
  label: string;
  value: number;
  description: string;
  tone: 'gold' | 'green' | 'blue';
}) {
  const tones = {
    gold: 'bg-[#f8f0e3] text-[#a87932]',
    green: 'bg-[#edf7f0] text-[#39845e]',
    blue: 'bg-[#eef3f9] text-[#597da3]',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-4 rounded-2xl border border-[#e9e2d7] bg-white p-5 shadow-[0_4px_18px_rgba(30,25,15,0.025)]"
    >
      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${tones[tone]}`}>
        <Icon size={21} />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-[#91897e]">{label}</p>
        <div className="mt-1 flex items-baseline gap-2">
          <span className="font-display text-2xl font-bold text-[#25221e]">
            {String(value).padStart(2, '0')}
          </span>
          <span className="truncate text-[10px] text-[#aaa398]">
            {description}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
