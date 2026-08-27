import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, Search, MoreVertical, Eye, RefreshCw, Trash2, Download, FileSearch } from 'lucide-react';
import { DEMO_DOCUMENT } from '@/lib/demo-data';
import { ATTENTION_LEVEL_CONFIG } from '@/types';

const FILTERS = ['All', 'Contracts', 'Rental Agreements', 'Employment', 'Legal Notices', 'Other'];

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

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-midnight-500 mb-2">My Documents</h1>
        <p className="text-slate-500">All your analyzed documents in one place.</p>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search documents..."
            className="input-field pl-11"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                filter === f ? 'bg-indigo-soft/10 text-indigo-soft border border-indigo-soft/20' : 'text-slate-500 hover:bg-slate-100'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Documents grid */}
      {documents.length === 0 ? (
        <div className="text-center py-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-100 mb-4">
            <FileText size={28} className="text-slate-400" />
          </div>
          <h3 className="font-display font-semibold text-midnight-500 mb-1">No documents found</h3>
          <p className="text-sm text-slate-500 mb-4">Upload your first document to get started.</p>
          <button onClick={() => navigate('/app/analyze')} className="btn-primary">
            <FileSearch size={18} />
            Upload Document
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {documents.map((doc, i) => {
            const config = ATTENTION_LEVEL_CONFIG[doc.attentionLevel];
            return (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="card p-5 group relative"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-lg bg-rose-50 flex items-center justify-center">
                    <FileText size={20} className="text-rose-500" />
                  </div>
                  <div className="relative">
                    <button
                      onClick={() => setOpenMenu(openMenu === doc.id ? null : doc.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
                    >
                      <MoreVertical size={16} />
                    </button>
                    {openMenu === doc.id && (
                      <div className="absolute right-0 top-full mt-1 w-44 bg-white rounded-xl border border-slate-200 shadow-lg z-20 animate-fade-in">
                        <button onClick={() => navigate(`/app/analysis/${doc.id}`)} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-t-xl">
                          <Eye size={14} /> Open
                        </button>
                        <button onClick={() => navigate('/app/analyze')} className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">
                          <RefreshCw size={14} /> Analyze again
                        </button>
                        <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">
                          <Download size={14} /> Download report
                        </button>
                        <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 rounded-b-xl">
                          <Trash2 size={14} /> Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Info */}
                <button onClick={() => navigate(`/app/analysis/${doc.id}`)} className="text-left w-full">
                  <h3 className="font-medium text-midnight-500 truncate mb-1">{doc.name}</h3>
                  <p className="text-xs text-slate-400 mb-3">{doc.type} · {doc.pageCount} pages · {doc.fileSize}</p>

                  <div className="grid grid-cols-2 gap-2 text-xs mb-3">
                    <div>
                      <p className="text-slate-400">Jurisdiction</p>
                      <p className="text-slate-600">{doc.jurisdiction}</p>
                    </div>
                    <div>
                      <p className="text-slate-400">Uploaded</p>
                      <p className="text-slate-600">{doc.uploadDate}</p>
                    </div>
                  </div>

                  <div className={`chip ${config.bg} ${config.text} ${config.border} border`}>
                    {config.label}
                  </div>
                </button>

                {doc.isDemo && (
                  <span className="absolute top-3 left-3 chip bg-amber-50 text-amber-700 border border-amber-200 text-[10px]">
                    Sample
                  </span>
                )}
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
