import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, AlertTriangle, X, Sparkles, ArrowRight } from 'lucide-react';
import { DEMO_DOCUMENT } from '@/lib/demo-data';
import { CLAUSE_CATEGORY_COLORS } from '@/types';
import { useNavigate } from 'react-router-dom';

const HIGHLIGHT_POSITIONS: Record<string, { start: number; end: number }[]> = {
  'clause-001': [{ start: 0, end: 260 }],
  'clause-002': [{ start: 0, end: 250 }],
  'clause-003': [{ start: 0, end: 220 }],
  'clause-004': [{ start: 100, end: 320 }],
  'clause-005': [{ start: 0, end: 250 }],
  'clause-006': [{ start: 0, end: 230 }],
  'clause-007': [{ start: 0, end: 210 }],
};

export function InteractiveDemo() {
  const [selectedClauseId, setSelectedClauseId] = useState<string | null>(null);
  const navigate = useNavigate();

  const clauses = DEMO_DOCUMENT.analysis!.clauses;
  const selectedClause = clauses.find((c) => c.id === selectedClauseId);

  const demoText = `RESIDENTIAL LEASE AGREEMENT

This Lease Agreement is made on August 25, 2026 at Bangalore, Karnataka between Mr. Rajesh Sharma ("Landlord") and Ms. Priya Patel ("Tenant").

1. TERM: The lease term shall be for 11 months from September 1, 2026 to July 31, 2027.

2. RENT: The Tenant shall pay monthly rent of ₹35,000 payable in advance on or before the 5th day of each month.

3. SECURITY DEPOSIT: The Tenant shall pay a security deposit of ₹1,40,000 equivalent to 4 months rent. The deposit shall be refunded within 30 days of termination, subject to deductions for damages.

4. LATE PAYMENT: If rent is not paid within 5 days of the due date, a late fee of ₹500 per day shall be charged. If unpaid for 15+ days, the Landlord may terminate.

5. RENEWAL: This agreement shall automatically renew for 12 months unless either party gives written notice 60 days before expiration.

6. REPAIRS: The Tenant shall be responsible for all repairs including plumbing, electrical, and structural repairs.

7. SUBLETTING: The Tenant shall not sublet without prior written consent of the Landlord.

8. DATA: The Landlord may collect and store personal information of the Tenant for this agreement and future reference.

9. DISPUTES: Any dispute shall be resolved through binding arbitration in Bangalore per the Arbitration Act 1996.`;

  function renderTextWithHighlights() {
    let result = demoText;
    const segments: { text: string; clauseId?: string }[] = [{ text: result }];

    for (const clause of clauses) {
      const positions = HIGHLIGHT_POSITIONS[clause.id] || [];
      for (const pos of positions) {
        const newSegments: { text: string; clauseId?: string }[] = [];
        for (const seg of segments) {
          if (seg.clauseId) {
            newSegments.push(seg);
            continue;
          }
          if (pos.start < seg.text.length && pos.end <= seg.text.length) {
            newSegments.push({ text: seg.text.slice(0, pos.start) });
            newSegments.push({ text: seg.text.slice(pos.start, pos.end), clauseId: clause.id });
            newSegments.push({ text: seg.text.slice(pos.end) });
          } else {
            newSegments.push(seg);
          }
        }
        segments.splice(0, segments.length, ...newSegments);
        break;
      }
    }

    return segments.map((seg, i) => {
      if (seg.clauseId) {
        const clause = clauses.find((c) => c.id === seg.clauseId)!;
        const colors = CLAUSE_CATEGORY_COLORS[clause.category];
        return (
          <mark
            key={i}
            className={`relative cursor-pointer rounded px-0.5 py-0.5 ${colors.bg} ${colors.text} border-b-2 ${colors.border.replace('border-', 'border-b-')} hover:shadow-md transition-all`}
            onClick={() => setSelectedClauseId(seg.clauseId!)}
          >
            {seg.text}
          </mark>
        );
      }
      return <span key={i}>{seg.text}</span>;
    });
  }

  return (
    <section id="product" className="py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold text-indigo-soft uppercase tracking-wide">Interactive Demo</span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-midnight-500">
            See it in action
          </h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            This is a sample rental agreement with AI-detected clauses. Click any highlighted text to see the analysis.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Document viewer */}
          <div className="lg:col-span-3">
            <div className="card p-6 h-full">
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-200">
                <FileText size={18} className="text-indigo-soft" />
                <span className="text-sm font-semibold text-midnight-500">
                  Residential Lease Agreement (Sample)
                </span>
                <span className="ml-auto chip bg-amber-50 text-amber-700 border border-amber-200">
                  Sample Document
                </span>
              </div>
              <div className="relative bg-slate-50 rounded-xl p-5 max-h-[500px] overflow-y-auto">
                <pre className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap font-sans">
                  {renderTextWithHighlights()}
                </pre>
              </div>
              <p className="mt-3 text-xs text-slate-400 flex items-center gap-1.5">
                <Sparkles size={12} className="text-indigo-soft" />
                Click highlighted clauses to see AI analysis
              </p>
            </div>
          </div>

          {/* Analysis panel */}
          <div className="lg:col-span-2">
            <div className="card p-6 h-full">
              <AnimatePresence mode="wait">
                {selectedClause ? (
                  <motion.div
                    key={selectedClause.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className={`chip ${CLAUSE_CATEGORY_COLORS[selectedClause.category].bg} ${CLAUSE_CATEGORY_COLORS[selectedClause.category].text} border ${CLAUSE_CATEGORY_COLORS[selectedClause.category].border}`}>
                        <AlertTriangle size={12} />
                        {selectedClause.category}
                      </div>
                      <button
                        onClick={() => setSelectedClauseId(null)}
                        className="text-slate-400 hover:text-slate-600"
                      >
                        <X size={16} />
                      </button>
                    </div>

                    <h3 className="font-display font-bold text-lg text-midnight-500 mb-2">{selectedClause.title}</h3>

                    <div className="mb-4">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Original Clause</p>
                      <p className="text-sm text-slate-600 italic leading-relaxed bg-slate-50 rounded-lg p-3">
                        "{selectedClause.originalText}"
                      </p>
                    </div>

                    <div className="mb-4">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">AI Explanation</p>
                      <p className="text-sm text-slate-700 leading-relaxed">{selectedClause.explanation}</p>
                    </div>

                    <div className="mb-4">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Why It Matters</p>
                      <p className="text-sm text-slate-700 leading-relaxed">{selectedClause.whyItMatters}</p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1.5">
                        Questions to Consider
                      </p>
                      <ul className="space-y-1.5">
                        {selectedClause.questionsToConsider.map((q, i) => (
                          <li key={i} className="text-sm text-slate-600 flex items-start gap-2">
                            <ArrowRight size={14} className="text-indigo-soft mt-0.5 flex-shrink-0" />
                            {q}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center h-full text-center py-12"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-gradient-brand-soft flex items-center justify-center mb-4">
                      <Sparkles size={28} className="text-indigo-soft" />
                    </div>
                    <h3 className="font-display font-semibold text-midnight-500 mb-2">AI Analysis Panel</h3>
                    <p className="text-sm text-slate-500 max-w-xs">
                      Click on any highlighted clause in the document to see a detailed AI analysis, explanation, and
                      recommended questions.
                    </p>
                    <div className="mt-6 space-y-2 w-full">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide text-left">
                        {clauses.length} clauses detected
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {clauses.slice(0, 5).map((c) => (
                          <button
                            key={c.id}
                            onClick={() => setSelectedClauseId(c.id)}
                            className={`chip ${CLAUSE_CATEGORY_COLORS[c.category].bg} ${CLAUSE_CATEGORY_COLORS[c.category].text} border ${CLAUSE_CATEGORY_COLORS[c.category].border} hover:scale-105 transition-transform cursor-pointer`}
                          >
                            {c.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <button onClick={() => navigate('/signup')} className="btn-primary">
            Try with your own document
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
