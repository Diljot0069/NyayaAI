import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Search,
  FileText,
  Sparkles,
  AlertTriangle,
  X,
  MessageSquare,
  Download,
  Globe,
  Calendar,
  Users,
  DollarSign,
  Bookmark,
} from 'lucide-react';
import { DEMO_DOCUMENT, DEMO_DOCUMENT_TEXT_PAGES } from '@/lib/demo-data';
import {
  CLAUSE_CATEGORY_COLORS,
  ATTENTION_LEVEL_CONFIG,
  SEVERITY_CONFIG,
  type Clause,
  type DocumentAnalysis,
} from '@/types';
import { Disclaimer } from '@/components/Disclaimer';
import { SourceList } from '@/components/SourceCard';

export function DocumentAnalysisPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const doc = DEMO_DOCUMENT;
  const analysis: DocumentAnalysis = doc.analysis!;

  const [currentPage, setCurrentPage] = useState(0);
  const [zoom, setZoom] = useState(100);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [selectedClause, setSelectedClause] = useState<Clause | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'clauses' | 'summary'>('overview');
  const [showClauseExplanation, setShowClauseExplanation] = useState(false);
  const [savedClauses, setSavedClauses] = useState<Set<string>>(new Set());

  const pages = DEMO_DOCUMENT_TEXT_PAGES;
  const totalPages = pages.length;
  const attentionConfig = ATTENTION_LEVEL_CONFIG[analysis.attentionLevel];

  const clausesOnPage = analysis.clauses.filter((c) => c.page === currentPage + 1);

  function toggleSaveClause(clauseId: string) {
    setSavedClauses((prev) => {
      const next = new Set(prev);
      if (next.has(clauseId)) next.delete(clauseId);
      else next.add(clauseId);
      return next;
    });
  }

  return (
    <div className="h-screen flex flex-col lg:flex-row overflow-hidden">
      {/* LEFT: Document viewer */}
      <div className="flex-1 lg:w-1/2 flex flex-col border-r border-slate-200 bg-slate-50">
        {/* Toolbar */}
        <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <FileText size={18} className="text-indigo-soft flex-shrink-0" />
            <span className="text-sm font-medium text-midnight-500 truncate">{doc.name}</span>
            {doc.isDemo && (
              <span className="chip bg-amber-50 text-amber-700 border border-amber-200 text-[10px] flex-shrink-0">
                Sample
              </span>
            )}
          </div>

          <div className="flex items-center gap-1">
            {showSearch ? (
              <div className="flex items-center gap-1.5 bg-slate-100 rounded-lg px-2 py-1">
                <Search size={14} className="text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search..."
                  className="bg-transparent text-sm outline-none w-32"
                  autoFocus
                />
                <button onClick={() => { setShowSearch(false); setSearchQuery(''); }} className="text-slate-400">
                  <X size={14} />
                </button>
              </div>
            ) : (
              <button onClick={() => setShowSearch(true)} className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100" aria-label="Search">
                <Search size={16} />
              </button>
            )}
            <button onClick={() => setZoom(Math.max(50, zoom - 10))} className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100" aria-label="Zoom out">
              <ZoomOut size={16} />
            </button>
            <span className="text-xs text-slate-400 w-12 text-center">{zoom}%</span>
            <button onClick={() => setZoom(Math.min(150, zoom + 10))} className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100" aria-label="Zoom in">
              <ZoomIn size={16} />
            </button>
          </div>
        </div>

        {/* Page navigation */}
        <div className="bg-white border-b border-slate-200 px-4 py-2 flex items-center justify-between">
          <button
            onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
            disabled={currentPage === 0}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-30"
            aria-label="Previous page"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="text-sm text-slate-600">Page {currentPage + 1} of {totalPages}</span>
          <button
            onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
            disabled={currentPage === totalPages - 1}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 disabled:opacity-30"
            aria-label="Next page"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Document content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 flex justify-center">
          <div
            className="bg-white rounded-xl shadow-md p-6 sm:p-8 max-w-2xl w-full transition-all"
            style={{ fontSize: `${zoom / 100}rem` }}
          >
            {pages[currentPage].map((line, i) => {
              const isHighlighted = clausesOnPage.some((c) => {
                return line.toLowerCase().includes(c.originalText.slice(0, 30).toLowerCase());
              });
              const clause = clausesOnPage.find((c) =>
                line.toLowerCase().includes(c.originalText.slice(0, 30).toLowerCase())
              );

              if (isHighlighted && clause) {
                const colors = CLAUSE_CATEGORY_COLORS[clause.category];
                return (
                  <p
                    key={i}
                    className={`mb-2 cursor-pointer rounded px-1 py-0.5 ${colors.bg} ${colors.text} hover:shadow-md transition-all border-b-2 ${colors.border.replace('border-', 'border-b-')}`}
                    onClick={() => setSelectedClause(clause)}
                  >
                    {line || '\u00A0'}
                  </p>
                );
              }

              if (searchQuery && line.toLowerCase().includes(searchQuery.toLowerCase())) {
                const idx = line.toLowerCase().indexOf(searchQuery.toLowerCase());
                return (
                  <p key={i} className="mb-2">
                    {line.slice(0, idx)}
                    <mark className="bg-amber-200 rounded px-0.5">{line.slice(idx, idx + searchQuery.length)}</mark>
                    {line.slice(idx + searchQuery.length)}
                    {'\u00A0'}
                  </p>
                );
              }

              return (
                <p key={i} className="mb-2 text-slate-700">
                  {line || '\u00A0'}
                </p>
              );
            })}

            {/* Clause markers */}
            {clausesOnPage.length > 0 && (
              <div className="mt-4 pt-4 border-t border-slate-100">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">
                  Clauses on this page
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {clausesOnPage.map((c) => {
                    const colors = CLAUSE_CATEGORY_COLORS[c.category];
                    return (
                      <button
                        key={c.id}
                        onClick={() => setSelectedClause(c)}
                        className={`chip ${colors.bg} ${colors.text} border ${colors.border} hover:scale-105 transition-transform`}
                      >
                        <AlertTriangle size={10} />
                        {c.title}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* RIGHT: AI analysis panel */}
      <div className="lg:w-1/2 flex flex-col bg-white overflow-hidden">
        {/* Tabs */}
        <div className="border-b border-slate-200 px-4 pt-4">
          <div className="flex items-center gap-1">
            {(['overview', 'clauses', 'summary'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2.5 text-sm font-medium rounded-t-lg transition-colors capitalize ${
                  activeTab === tab
                    ? 'text-indigo-soft border-b-2 border-indigo-soft bg-indigo-soft/5'
                    : 'text-slate-500 hover:text-midnight-500 hover:bg-slate-50'
                }`}
              >
                {tab === 'clauses' ? `Clauses (${analysis.clauses.length})` : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        <div className="flex-1 overflow-y-auto px-4 py-5">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div key="overview" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5">
                <h2 className="font-display text-lg font-bold text-midnight-500">Document Overview</h2>

                {/* Key info grid */}
                <div className="grid grid-cols-2 gap-3">
                  <InfoCard icon={FileText} label="Document Type" value={analysis.documentType} />
                  <InfoCard icon={Globe} label="Jurisdiction" value={analysis.jurisdiction} />
                  <InfoCard icon={FileText} label="Pages" value={`${doc.pageCount} pages`} />
                  <InfoCard icon={AlertTriangle} label="Important Clauses" value={`${analysis.clauses.length} detected`} />
                </div>

                {/* Attention level */}
                <div className={`rounded-xl p-4 ${attentionConfig.bg} ${attentionConfig.border} border`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-midnight-500">Attention Level</span>
                    <span className={`chip ${attentionConfig.bg} ${attentionConfig.text} ${attentionConfig.border} border`}>
                      {attentionConfig.label}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-white/60 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: analysis.attentionLevel === 'high' ? '85%' : analysis.attentionLevel === 'moderate' ? '55%' : '25%' }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className={`h-full ${attentionConfig.bar} rounded-full`}
                    />
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    This is an AI-generated prioritization, not a legal determination.
                  </p>
                </div>

                {/* Parties */}
                <div>
                  <h3 className="text-sm font-semibold text-midnight-500 mb-2 flex items-center gap-2">
                    <Users size={16} className="text-indigo-soft" /> Parties
                  </h3>
                  <div className="space-y-2">
                    {analysis.parties.map((party, i) => (
                      <div key={i} className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-lg">
                        <div className="w-2 h-2 rounded-full bg-indigo-soft" />
                        <span className="text-sm text-slate-700">{party}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Important dates */}
                <div>
                  <h3 className="text-sm font-semibold text-midnight-500 mb-2 flex items-center gap-2">
                    <Calendar size={16} className="text-indigo-soft" /> Important Dates
                  </h3>
                  <div className="space-y-2">
                    {analysis.importantDates.map((date, i) => (
                      <div key={i} className="flex items-start gap-3 px-3 py-2 bg-slate-50 rounded-lg">
                        <div className="text-center flex-shrink-0">
                          <p className="text-xs font-bold text-indigo-soft">{new Date(date.date).toLocaleDateString('en-US', { month: 'short' })}</p>
                          <p className="text-sm font-bold text-midnight-500">{new Date(date.date).getDate()}</p>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-midnight-500">{date.label}</p>
                          {date.description && <p className="text-xs text-slate-500 mt-0.5">{date.description}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Financial obligations */}
                <div>
                  <h3 className="text-sm font-semibold text-midnight-500 mb-2 flex items-center gap-2">
                    <DollarSign size={16} className="text-indigo-soft" /> Financial Obligations
                  </h3>
                  <div className="space-y-2">
                    {analysis.financialObligations.map((fin, i) => (
                      <div key={i} className="flex items-center justify-between px-3 py-2 bg-slate-50 rounded-lg">
                        <div>
                          <p className="text-sm font-medium text-midnight-500">{fin.label}</p>
                          {fin.frequency && <p className="text-xs text-slate-500">{fin.frequency}</p>}
                        </div>
                        <span className="text-sm font-bold text-midnight-500">{fin.amount}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Sources */}
                <SourceList sources={analysis.sources} />

                {/* Disclaimer */}
                <Disclaimer variant="full" text={analysis.disclaimer} />
              </motion.div>
            )}

            {activeTab === 'clauses' && (
              <motion.div key="clauses" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
                <div className="flex items-center justify-between mb-2">
                  <h2 className="font-display text-lg font-bold text-midnight-500">Detected Clauses</h2>
                  <span className="text-xs text-slate-400">{analysis.clauses.length} clauses</span>
                </div>
                {analysis.clauses.map((clause, i) => {
                  const colors = CLAUSE_CATEGORY_COLORS[clause.category];
                  const sevConfig = SEVERITY_CONFIG[clause.severity];
                  return (
                    <motion.div
                      key={clause.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      className="card p-4 cursor-pointer hover:scale-[1.01] transition-transform"
                      onClick={() => setSelectedClause(clause)}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <span className={`chip ${colors.bg} ${colors.text} border ${colors.border}`}>
                            <AlertTriangle size={10} />
                            {clause.category}
                          </span>
                          <span className={`chip ${sevConfig.bg} ${sevConfig.text}`}>{sevConfig.label}</span>
                        </div>
                        <button
                          onClick={(e) => { e.stopPropagation(); toggleSaveClause(clause.id); }}
                          className={`text-slate-300 hover:text-indigo-soft ${savedClauses.has(clause.id) ? 'text-indigo-soft fill-current' : ''}`}
                        >
                          <Bookmark size={16} />
                        </button>
                      </div>
                      <h3 className="font-display font-semibold text-midnight-500 mb-1">{clause.title}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">{clause.explanation}</p>
                      <p className="text-xs text-slate-400 mt-2">Page {clause.page}</p>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}

            {activeTab === 'summary' && (
              <motion.div key="summary" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                <h2 className="font-display text-lg font-bold text-midnight-500">Executive Summary</h2>
                <div className="bg-gradient-brand-soft rounded-xl p-4">
                  <p className="text-sm text-slate-700 leading-relaxed">{analysis.summary}</p>
                </div>

                <button
                  onClick={() => navigate('/app/chat')}
                  className="w-full btn-secondary text-sm"
                >
                  <MessageSquare size={16} />
                  Ask questions about this document
                </button>

                <button className="w-full btn-primary text-sm">
                  <Download size={16} />
                  Download Analysis Report
                </button>

                <Disclaimer variant="full" text={analysis.disclaimer} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Clause detail modal */}
      <AnimatePresence>
        {selectedClause && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { setSelectedClause(null); setShowClauseExplanation(false); }}
            className="fixed inset-0 bg-midnight-500/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto"
            >
              <ClauseDetail
                clause={selectedClause}
                onClose={() => { setSelectedClause(null); setShowClauseExplanation(false); }}
                onAskLexora={() => { setSelectedClause(null); navigate('/app/chat'); }}
                showExplanation={showClauseExplanation}
                setShowExplanation={setShowClauseExplanation}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile sticky Ask AI button */}
      <button
        onClick={() => navigate('/app/chat')}
        className="lg:hidden fixed bottom-6 right-6 btn-primary px-5 py-3 shadow-xl z-30"
      >
        <MessageSquare size={18} />
        Ask AI
      </button>
    </div>
  );
}

function InfoCard({ icon: Icon, label, value }: { icon: typeof FileText; label: string; value: string }) {
  return (
    <div className="bg-slate-50 rounded-xl p-3">
      <div className="flex items-center gap-1.5 text-slate-400 mb-1">
        <Icon size={14} />
        <span className="text-xs">{label}</span>
      </div>
      <p className="text-sm font-medium text-midnight-500">{value}</p>
    </div>
  );
}

function ClauseDetail({
  clause,
  onClose,
  onAskLexora,
  showExplanation,
  setShowExplanation,
}: {
  clause: Clause;
  onClose: () => void;
  onAskLexora: () => void;
  showExplanation: boolean;
  setShowExplanation: (v: boolean) => void;
}) {
  const colors = CLAUSE_CATEGORY_COLORS[clause.category];
  const sevConfig = SEVERITY_CONFIG[clause.severity];

  return (
    <div className="p-6">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className={`chip ${colors.bg} ${colors.text} border ${colors.border}`}>
            <AlertTriangle size={10} />
            {clause.category}
          </span>
          <span className={`chip ${sevConfig.bg} ${sevConfig.text}`}>{sevConfig.label}</span>
        </div>
        <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
          <X size={20} />
        </button>
      </div>

      <h3 className="font-display text-xl font-bold text-midnight-500 mb-4">{clause.title}</h3>

      <div className="space-y-4">
        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">Original Clause</p>
          <p className="text-sm text-slate-600 italic leading-relaxed bg-slate-50 rounded-lg p-3">
            "{clause.originalText}"
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">AI Explanation</p>
          <p className="text-sm text-slate-700 leading-relaxed">{clause.explanation}</p>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">Why It Matters</p>
          <p className="text-sm text-slate-700 leading-relaxed">{clause.whyItMatters}</p>
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">Questions to Consider</p>
          <ul className="space-y-1.5">
            {clause.questionsToConsider.map((q, i) => (
              <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                <ChevronRight size={14} className="text-indigo-soft mt-1 flex-shrink-0" />
                {q}
              </li>
            ))}
          </ul>
        </div>

        {!showExplanation ? (
          <button
            onClick={() => setShowExplanation(true)}
            className="w-full btn-secondary text-sm"
          >
            <Sparkles size={14} />
            Explain this clause in detail
          </button>
        ) : (
          <div className="bg-indigo-soft/5 rounded-xl p-4 space-y-3 animate-fade-in">
            <p className="text-xs font-semibold text-indigo-soft uppercase tracking-wide">Detailed Explanation</p>
            <div>
              <p className="text-xs font-medium text-slate-400 mb-0.5">Who it affects</p>
              <p className="text-sm text-slate-700">This clause affects you as the party signing the document.</p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-400 mb-0.5">Legal context</p>
              <p className="text-sm text-slate-700">
                The enforceability may depend on applicable law in your jurisdiction. Some clauses may be unenforceable
                or modified by consumer protection or tenancy laws.
              </p>
            </div>
          </div>
        )}

        <button onClick={onAskLexora} className="w-full btn-primary text-sm">
          <MessageSquare size={14} />
          Ask Lexora about this clause
        </button>
      </div>
    </div>
  );
}
