import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Search,
  MoreVertical,
  Eye,
  RefreshCw,
  Trash2,
  Download,
  FileSearch,
  UploadCloud,
  Sparkles,
  ShieldCheck,
  CalendarDays,
  Globe2,
  FileCheck2,
  ArrowUpRight,
  FolderOpen,
  SlidersHorizontal,
  ChevronDown,
  X,
} from 'lucide-react';
import { DEMO_DOCUMENT } from '@/lib/demo-data';
import { ATTENTION_LEVEL_CONFIG } from '@/types';

const FILTERS = [
  'All',
  'Contracts',
  'Rental Agreements',
  'Employment',
  'Legal Notices',
  'Other',
];

export function MyDocumentsPage() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const documents = [DEMO_DOCUMENT].filter((doc) => {
    if (filter !== 'All' && doc.category !== filter) return false;
    if (search && !doc.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const totalDocuments = [DEMO_DOCUMENT].length;
  const highAttention = [DEMO_DOCUMENT].filter(
    (doc) => doc.attentionLevel === 'high'
  ).length;

  return (
    <div className="min-h-full bg-[#f8f7f3]">
      <div className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-12">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#eadfc9] bg-[#f8f0e3] px-3 py-1.5">
            <FolderOpen size={13} className="text-[#a87932]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#986c28]">
              Your legal workspace
            </span>
          </div>

          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#211f1b] sm:text-4xl">
                My Documents
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#817a70] sm:text-base">
                Your documents, analyses and important legal information,
                organized in one place.
              </p>
            </div>

            <button
              onClick={() => navigate('/app/analyze')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#211f1b] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/10 transition-all hover:-translate-y-0.5 hover:bg-[#39342d]"
            >
              <UploadCloud size={17} className="text-[#e7bd73]" />
              Upload document
              <ArrowUpRight size={15} className="text-[#e7bd73]" />
            </button>
          </div>
        </motion.div>

        {/* Statistics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <StatCard
            icon={FileText}
            label="Total documents"
            value={String(totalDocuments).padStart(2, '0')}
            description="Documents in your workspace"
            tone="gold"
          />
          <StatCard
            icon={FileCheck2}
            label="Analyzed documents"
            value={String(totalDocuments).padStart(2, '0')}
            description="Available for review"
            tone="green"
          />
          <StatCard
            icon={ShieldCheck}
            label="High attention"
            value={String(highAttention).padStart(2, '0')}
            description="Require closer review"
            tone="rose"
          />
        </div>

        {/* Library section */}
        <section>
          <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-xl font-bold text-[#25221e]">
                Document library
              </h2>
              <p className="mt-1 text-xs text-[#91897e]">
                Browse and manage your legal documents.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#91897e]">
              <SlidersHorizontal size={14} />
              {documents.length} {documents.length === 1 ? 'document' : 'documents'} shown
            </div>
          </div>

          {/* Search and filters */}
          <div className="mb-6 rounded-2xl border border-[#e9e2d7] bg-white p-4 shadow-[0_4px_18px_rgba(30,25,15,0.025)]">
            <div className="flex flex-col gap-4">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a39b8f]"
                />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by document name..."
                  className="h-12 w-full rounded-xl border border-[#e9e3d9] bg-[#faf9f6] pl-11 pr-11 text-sm text-[#302c27] outline-none transition-all placeholder:text-[#aaa398] focus:border-[#c5a16a] focus:bg-white focus:ring-4 focus:ring-[#c5a16a]/10"
                />
                {search && (
                  <button
                    onClick={() => setSearch('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#a39b8f] hover:text-[#302c27]"
                    aria-label="Clear search"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                {FILTERS.map((f) => {
                  const active = filter === f;
                  return (
                    <button
                      key={f}
                      onClick={() => setFilter(f)}
                      className={`rounded-lg px-4 py-2.5 text-xs font-semibold transition-all ${
                        active
                          ? 'border border-[#211f1b] bg-[#211f1b] text-white shadow-sm'
                          : 'border border-[#eae4da] bg-white text-[#777065] hover:border-[#c6a36b] hover:bg-[#faf7f0] hover:text-[#916b31]'
                      }`}
                    >
                      {f}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Documents */}
          {documents.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-[#e9e2d7] bg-white px-5 py-20 text-center shadow-sm"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f8f0e3] text-[#a87932]">
                <FileSearch size={28} />
              </div>
              <h3 className="font-display text-lg font-bold text-[#302c27]">
                No documents found
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#91897e]">
                We couldn't find a document matching your search.
                Try another keyword or category.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => {
                    setSearch('');
                    setFilter('All');
                  }}
                  className="rounded-xl border border-[#e9e2d7] px-4 py-3 text-sm font-semibold text-[#625c52] hover:bg-[#faf8f3]"
                >
                  Clear filters
                </button>
                <button
                  onClick={() => navigate('/app/analyze')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#211f1b] px-4 py-3 text-sm font-semibold text-white hover:bg-[#39342d]"
                >
                  <UploadCloud size={16} />
                  Upload document
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {documents.map((doc, i) => {
                const config = ATTENTION_LEVEL_CONFIG[doc.attentionLevel];

                return (
                  <motion.article
                    key={doc.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: i * 0.07 }}
                    className="group relative overflow-visible rounded-2xl border border-[#e9e2d7] bg-white shadow-[0_5px_20px_rgba(30,25,15,0.025)] transition-all duration-300 hover:-translate-y-1 hover:border-[#d5c3a3] hover:shadow-[0_15px_35px_rgba(30,25,15,0.08)]"
                  >
                    {/* Card header */}
                    <div className="relative flex items-start justify-between border-b border-[#eee9e0] bg-[#fbfaf7] p-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#211f1b] text-[#e7bd73] shadow-md shadow-black/10">
                          <FileText size={22} />
                        </div>
                        <div>
                          <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-[#a87932]">
                            {doc.type}
                          </p>
                          <p className="mt-1 text-[11px] text-[#928a7f]">
                            {doc.pageCount} pages · {doc.fileSize}
                          </p>
                        </div>
                      </div>

                      <div className="relative">
                        <button
                          onClick={() =>
                            setOpenMenu(openMenu === doc.id ? null : doc.id)
                          }
                          className="flex h-9 w-9 items-center justify-center rounded-lg text-[#928a7f] transition-colors hover:bg-[#eee9e0] hover:text-[#302c27]"
                          aria-label="Document actions"
                        >
                          <MoreVertical size={18} />
                        </button>

                        <AnimatePresence>
                          {openMenu === doc.id && (
                            <motion.div
                              initial={{ opacity: 0, y: -5, scale: 0.97 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: -5, scale: 0.97 }}
                              className="absolute right-0 top-full z-30 mt-2 w-48 overflow-hidden rounded-xl border border-[#e9e2d7] bg-white py-1 shadow-xl"
                            >
                              <button
                                onClick={() => navigate(`/app/analysis/${doc.id}`)}
                                className="flex w-full items-center gap-3 px-4 py-3 text-left text-xs font-medium text-[#625c52] hover:bg-[#faf7f0]"
                              >
                                <Eye size={15} /> Open document
                              </button>
                              <button
                                onClick={() => navigate('/app/analyze')}
                                className="flex w-full items-center gap-3 px-4 py-3 text-left text-xs font-medium text-[#625c52] hover:bg-[#faf7f0]"
                              >
                                <RefreshCw size={15} /> Analyze again
                              </button>
                              <button
                                onClick={() => setOpenMenu(null)}
                                className="flex w-full items-center gap-3 px-4 py-3 text-left text-xs font-medium text-[#625c52] hover:bg-[#faf7f0]"
                              >
                                <Download size={15} /> Download report
                              </button>
                              <button
                                onClick={() => setOpenMenu(null)}
                                className="flex w-full items-center gap-3 border-t border-[#eee9e0] px-4 py-3 text-left text-xs font-medium text-rose-600 hover:bg-rose-50"
                              >
                                <Trash2 size={15} /> Delete document
                              </button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>

                      {doc.isDemo && (
                        <span className="absolute -top-2 left-4 rounded-full border border-[#ead8b7] bg-[#fff9ec] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-[#9c702e]">
                          Sample document
                        </span>
                      )}
                    </div>

                    {/* Card content */}
                    <button
                      onClick={() => navigate(`/app/analysis/${doc.id}`)}
                      className="block w-full p-5 text-left"
                    >
                      <h3 className="truncate font-display text-base font-bold text-[#302c27] transition-colors group-hover:text-[#a87932]">
                        {doc.name}
                      </h3>

                      <p className="mt-2 line-clamp-2 min-h-[36px] text-xs leading-5 text-[#91897e]">
                        {doc.category}
                      </p>

                      <div className="my-4 grid grid-cols-2 gap-3">
                        <div className="rounded-xl bg-[#f8f7f3] p-3">
                          <div className="mb-2 flex items-center gap-1.5 text-[10px] text-[#a39b8f]">
                            <Globe2 size={12} />
                            Jurisdiction
                          </div>
                          <p className="text-xs font-semibold text-[#514b42]">
                            {doc.jurisdiction}
                          </p>
                        </div>

                        <div className="rounded-xl bg-[#f8f7f3] p-3">
                          <div className="mb-2 flex items-center gap-1.5 text-[10px] text-[#a39b8f]">
                            <CalendarDays size={12} />
                            Uploaded
                          </div>
                          <p className="text-xs font-semibold text-[#514b42]">
                            {doc.uploadDate}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-[#eee9e0] pt-4">
                        <span
                          className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-[10px] font-bold ${config.bg} ${config.text} ${config.border}`}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-current" />
                          {config.label}
                        </span>

                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#a87932] transition-all group-hover:gap-2">
                          View analysis
                          <ArrowUpRight size={14} />
                        </span>
                      </div>
                    </button>
                  </motion.article>
                );
              })}
            </div>
          )}
        </section>

        {/* Footer note */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[#e9e3d9] pt-5 sm:flex-row">
          <div className="flex items-center gap-2 text-[11px] text-[#969087]">
            <ShieldCheck size={14} className="text-[#a87932]" />
            Your legal workspace
          </div>
          <p className="text-[10px] text-[#aaa398]">
            AI-generated legal information should be independently verified.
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
  value: string;
  description: string;
  tone: 'gold' | 'green' | 'rose';
}) {
  const tones = {
    gold: 'bg-[#f8f0e3] text-[#a87932]',
    green: 'bg-[#edf7f0] text-[#39845e]',
    rose: 'bg-[#fff0ee] text-[#c45c54]',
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
            {value}
          </span>
          <span className="truncate text-[10px] text-[#aaa398]">
            {description}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
