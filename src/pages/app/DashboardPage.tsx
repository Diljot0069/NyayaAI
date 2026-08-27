import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileSearch, MessageSquare, ArrowRight, Clock, Bookmark, FileText, TrendingUp } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { DEMO_DOCUMENT, DEMO_INSIGHTS, DEMO_CONVERSATIONS } from '@/lib/demo-data';
import { ATTENTION_LEVEL_CONFIG } from '@/types';

export function DashboardPage() {
  const { profile } = useAuth();
  const navigate = useNavigate();
  const [greeting, setGreeting] = useState('Good afternoon');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  const firstName = profile?.fullName?.split(' ')[0] || 'there';
  const recentDocs = [DEMO_DOCUMENT];
  const recentChats = DEMO_CONVERSATIONS.slice(0, 3);
  const recentInsights = DEMO_INSIGHTS.slice(0, 2);

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
      {/* Greeting */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-midnight-500">
          {greeting}, {firstName}. What would you like to understand?
        </h1>
        <p className="mt-2 text-slate-500">Analyze a document or ask a legal question to get started.</p>
      </motion.div>

      {/* Two major action cards */}
      <div className="grid sm:grid-cols-2 gap-5 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <button
            onClick={() => navigate('/app/analyze')}
            className="w-full text-left card p-7 group hover:scale-[1.01] transition-transform"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-brand flex items-center justify-center shadow-lg shadow-indigo-soft/20 group-hover:scale-110 transition-transform">
                <FileSearch size={26} className="text-white" />
              </div>
              <ArrowRight size={20} className="text-slate-300 group-hover:text-indigo-soft group-hover:translate-x-1 transition-all" />
            </div>
            <h2 className="font-display text-xl font-bold text-midnight-500 mb-2">Analyze a Document</h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              Upload a contract, agreement, policy, or legal document and let Lexora identify important clauses and
              potential risks.
            </p>
            <span className="inline-flex items-center gap-2 text-sm font-medium text-indigo-soft">
              Upload Document
              <ArrowRight size={14} />
            </span>
            <p className="mt-3 text-xs text-slate-400">Supports PDF, PNG, JPG, JPEG · Max 10MB</p>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
        >
          <button
            onClick={() => navigate('/app/chat')}
            className="w-full text-left card p-7 group hover:scale-[1.01] transition-transform"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-lavender-soft to-cyan-accent flex items-center justify-center shadow-lg shadow-lavender-soft/20 group-hover:scale-110 transition-transform">
                <MessageSquare size={26} className="text-white" />
              </div>
              <ArrowRight size={20} className="text-slate-300 group-hover:text-indigo-soft group-hover:translate-x-1 transition-all" />
            </div>
            <h2 className="font-display text-xl font-bold text-midnight-500 mb-2">Ask a Legal Question</h2>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              Ask questions about laws, regulations, legal concepts, or specific sections across multiple jurisdictions.
            </p>
            <span className="inline-flex items-center gap-2 text-sm font-medium text-indigo-soft">
              Ask a Question
              <ArrowRight size={14} />
            </span>
            <p className="mt-3 text-xs text-slate-400">Supports India, US, UK, Canada, Australia & more</p>
          </button>
        </motion.div>
      </div>

      {/* Recent activity */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Recent documents */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="card p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <FileText size={18} className="text-indigo-soft" />
              <h3 className="font-display font-semibold text-midnight-500">Recent Documents</h3>
            </div>
            <button onClick={() => navigate('/app/documents')} className="text-xs text-indigo-soft hover:underline">
              View all
            </button>
          </div>
          <div className="space-y-3">
            {recentDocs.map((doc) => {
              const config = ATTENTION_LEVEL_CONFIG[doc.attentionLevel];
              return (
                <button
                  key={doc.id}
                  onClick={() => navigate(`/app/analysis/${doc.id}`)}
                  className="w-full text-left flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-rose-50 flex items-center justify-center flex-shrink-0">
                    <FileText size={18} className="text-rose-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-midnight-500 truncate">{doc.name}</p>
                    <p className="text-xs text-slate-400">{doc.type} · {doc.pageCount} pages</p>
                  </div>
                  <span className={`chip ${config.bg} ${config.text} ${config.border} border text-[10px] flex-shrink-0`}>
                    {doc.attentionLevel}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Recent chats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="card p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Clock size={18} className="text-indigo-soft" />
              <h3 className="font-display font-semibold text-midnight-500">Recent Chats</h3>
            </div>
            <button onClick={() => navigate('/app/history')} className="text-xs text-indigo-soft hover:underline">
              View all
            </button>
          </div>
          <div className="space-y-3">
            {recentChats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => navigate('/app/chat')}
                className="w-full text-left flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-indigo-soft/10 flex items-center justify-center flex-shrink-0">
                  <MessageSquare size={18} className="text-indigo-soft" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-midnight-500 truncate">{chat.title}</p>
                  <p className="text-xs text-slate-400">{chat.jurisdiction}</p>
                </div>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Saved insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="card p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Bookmark size={18} className="text-indigo-soft" />
              <h3 className="font-display font-semibold text-midnight-500">Saved Insights</h3>
            </div>
            <button onClick={() => navigate('/app/insights')} className="text-xs text-indigo-soft hover:underline">
              View all
            </button>
          </div>
          <div className="space-y-3">
            {recentInsights.map((insight) => (
              <button
                key={insight.id}
                onClick={() => navigate('/app/insights')}
                className="w-full text-left flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center flex-shrink-0">
                  <TrendingUp size={18} className="text-emerald-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-midnight-500 truncate">{insight.question}</p>
                  <p className="text-xs text-slate-400">{insight.jurisdiction} · {insight.date}</p>
                </div>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
