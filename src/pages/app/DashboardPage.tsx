import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FileSearch,
  MessageSquare,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Bookmark,
  FileText,
  TrendingUp,
  Sparkles,
  ShieldCheck,
  Scale,
  Plus,
  ChevronRight,
  Gavel,
  Command,
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import {
  DEMO_DOCUMENT,
  DEMO_INSIGHTS,
  DEMO_CONVERSATIONS,
} from '@/lib/demo-data';
import { ATTENTION_LEVEL_CONFIG } from '@/types';

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0 },
};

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

  const stats = [
    {
      label: 'Documents analyzed',
      value: recentDocs.length.toString().padStart(2, '0'),
      detail: 'Legal documents',
      icon: FileText,
    },
    {
      label: 'Legal conversations',
      value: recentChats.length.toString().padStart(2, '0'),
      detail: 'AI conversations',
      icon: MessageSquare,
    },
    {
      label: 'Saved insights',
      value: recentInsights.length.toString().padStart(2, '0'),
      detail: 'Knowledge saved',
      icon: Bookmark,
    },
  ];

  return (
    <div className="min-h-full bg-[#f7f6f2] text-[#211f1b]">
      <div className="mx-auto max-w-[1500px] px-5 py-7 sm:px-8 lg:px-10 lg:py-10">

        {/* Top heading */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#e8dfce] bg-[#f3ecdf] px-3 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ad813d]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.19em] text-[#98713a]">
                NYAYA AI · LEGAL WORKSPACE
              </span>
            </div>

            <p className="mb-1 text-sm font-medium text-[#938b7f]">
              {greeting}
            </p>

            <h1 className="font-display text-3xl font-semibold tracking-tight text-[#201e1a] sm:text-4xl lg:text-[42px]">
              Welcome back, {firstName}
              <span className="text-[#b38b4c]">.</span>
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-[#827c72] sm:text-base">
              Your legal workspace is ready. Research cases, understand
              documents, and find clarity in complex legal matters.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => navigate('/app/analyze')}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#ded7ca] bg-white px-4 py-3 text-xs font-semibold text-[#49443b] shadow-sm transition-all hover:border-[#b99a65] hover:bg-[#fcfaf6]"
            >
              <FileSearch size={16} />
              Analyze document
            </button>

            <button
              onClick={() => navigate('/app/chat')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#211f1b] px-5 py-3 text-xs font-semibold text-white shadow-lg shadow-black/10 transition-all hover:-translate-y-0.5 hover:bg-[#39342d]"
            >
              <Plus size={16} />
              New conversation
              <ArrowUpRight size={14} className="text-[#d9b777]" />
            </button>
          </div>
        </motion.div>

        {/* Main feature panel */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="relative mb-7 overflow-hidden rounded-[26px] bg-[#211f1b] shadow-[0_15px_45px_rgba(34,30,22,0.12)]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(185,145,76,0.19),transparent_48%)]" />
          <div className="absolute -right-16 -top-32 h-80 w-80 rounded-full border border-[#b89458]/15" />
          <div className="absolute -right-5 -top-20 h-64 w-64 rounded-full border border-[#b89458]/10" />
          <div className="absolute bottom-0 right-[20%] h-36 w-36 rounded-full bg-[#b38b4c]/5 blur-3xl" />

          <div className="relative grid gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_auto] lg:items-center lg:px-11 lg:py-10">
            <div className="max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#b89458]/30 bg-[#b89458]/10 px-3 py-1.5">
                <Sparkles size={13} className="text-[#d7b575]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#ddc18f]">
                  Your intelligent legal companion
                </span>
              </div>

              <h2 className="font-display text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl lg:text-[36px]">
                Make sense of the law.
                <br />
                <span className="text-[#d4b477]">Make informed decisions.</span>
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-7 text-[#c2bdb3]">
                From understanding legal judgments to reviewing complex
                agreements, bring your legal questions into one intelligent
                workspace.
              </p>

              <button
                onClick={() => navigate('/app/chat')}
                className="mt-7 inline-flex items-center gap-3 rounded-xl bg-[#c49a53] px-5 py-3.5 text-xs font-bold text-[#211f1b] transition-all hover:-translate-y-0.5 hover:bg-[#d4b477]"
              >
                Explore legal assistant
                <ArrowRight size={16} />
              </button>
            </div>

            <div className="hidden h-48 w-48 items-center justify-center lg:flex">
              <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-[#c49a53]/25 bg-[#c49a53]/[0.06]">
                <div className="absolute inset-3 rounded-full border border-[#c49a53]/20" />
                <div className="absolute inset-7 rounded-full border border-[#c49a53]/20" />
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#c49a53]/30 bg-[#c49a53]/10 text-[#d7b575]">
                  <Scale size={42} strokeWidth={1.2} />
                </div>
                <div className="absolute -right-1 top-7 flex h-8 w-8 items-center justify-center rounded-full border border-[#c49a53]/30 bg-[#29251e] text-[#d7b575]">
                  <Gavel size={14} />
                </div>
                <div className="absolute -bottom-1 left-6 flex h-7 w-7 items-center justify-center rounded-full border border-[#c49a53]/30 bg-[#29251e] text-[#d7b575]">
                  <Sparkles size={12} />
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/[0.09] px-6 py-4 sm:px-9 lg:px-11">
            <div className="flex items-center gap-2 text-[10px] font-medium text-[#c8c1b5]">
              <ShieldCheck size={14} className="text-[#d0ad70]" />
              Secure workspace
            </div>
            <div className="flex items-center gap-2 text-[10px] font-medium text-[#c8c1b5]">
              <Command size={14} className="text-[#d0ad70]" />
              AI-assisted legal research
            </div>
            <div className="flex items-center gap-2 text-[10px] font-medium text-[#c8c1b5]">
              <Scale size={14} className="text-[#d0ad70]" />
              Legal information and insights
            </div>
          </div>
        </motion.section>

        {/* Statistics */}
        <motion.section
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          transition={{ duration: 0.45, delay: 0.13 }}
          className="mb-9 grid gap-4 sm:grid-cols-3"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="group relative overflow-hidden rounded-2xl border border-[#e9e4da] bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#d7c39d] hover:shadow-[0_12px_30px_rgba(35,29,18,0.06)]"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#928a7e]">
                      {stat.label}
                    </p>
                    <p className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#25221d]">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[11px] text-[#a39b8f]">
                      {stat.detail}
                    </p>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f5f0e6] text-[#a9803e] transition-colors group-hover:bg-[#eee2cc]">
                    <Icon size={19} strokeWidth={1.7} />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#b58b48] transition-all duration-500 group-hover:w-full" />
              </div>
            );
          })}
        </motion.section>

        {/* Activity heading */}
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-2">
              <span className="h-px w-6 bg-[#b58b48]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#a17c42]">
                Overview
              </span>
            </div>
            <h2 className="font-display text-xl font-semibold tracking-tight text-[#25221d]">
              Your workspace
            </h2>
            <p className="mt-1 text-xs text-[#918a7f]">
              Your recent legal activity, all in one place.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 text-[10px] font-medium text-[#8b8478]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8a9d76]" />
            Workspace overview
          </div>
        </div>

        {/* Activity panels */}
        <div className="grid items-stretch gap-5 lg:grid-cols-3">

          {/* Documents */}
          <motion.section
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.4, delay: 0.16 }}
            className="flex flex-col rounded-2xl border border-[#e9e4da] bg-white p-5 shadow-[0_3px_12px_rgba(30,25,15,0.025)] transition-shadow hover:shadow-[0_12px_28px_rgba(30,25,15,0.05)]"
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f5efe4] text-[#a67d3c]">
                  <FileText size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#29251f]">Recent documents</h3>
                  <p className="mt-0.5 text-[10px] text-[#a29a8e]">Uploaded files</p>
                </div>
              </div>
              <button
                onClick={() => navigate('/app/documents')}
                className="inline-flex items-center gap-1 text-[10px] font-bold text-[#a17b3f] transition-colors hover:text-[#72501d]"
              >
                View all <ChevronRight size={13} />
              </button>
            </div>

            <div className="flex-1 space-y-2">
              {recentDocs.map((doc) => {
                const config = ATTENTION_LEVEL_CONFIG[doc.attentionLevel];
                return (
                  <button
                    key={doc.id}
                    onClick={() => navigate(`/app/analysis/${doc.id}`)}
                    className="flex w-full items-center gap-3 rounded-xl border border-transparent p-3 text-left transition-all hover:border-[#eee6d8] hover:bg-[#faf8f3]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f9eeeb] text-[#b66d5c]">
                      <FileText size={18} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-[#302c25]">{doc.name}</p>
                      <p className="mt-1 text-[10px] text-[#a39b8f]">
                        {doc.type} · {doc.pageCount} pages
                      </p>
                    </div>
                    <span className={`chip ${config.bg} ${config.text} ${config.border} border text-[9px]`}>
                      {doc.attentionLevel}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => navigate('/app/analyze')}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#ded5c7] py-3 text-[11px] font-semibold text-[#98733b] transition-colors hover:border-[#b58b48] hover:bg-[#faf7f0]"
            >
              <Plus size={14} /> Analyze another document
            </button>
          </motion.section>

          {/* Conversations */}
          <motion.section
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.4, delay: 0.21 }}
            className="flex flex-col rounded-2xl border border-[#e9e4da] bg-white p-5 shadow-[0_3px_12px_rgba(30,25,15,0.025)] transition-shadow hover:shadow-[0_12px_28px_rgba(30,25,15,0.05)]"
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f0eee8] text-[#746b5d]">
                  <Clock size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#29251f]">Recent conversations</h3>
                  <p className="mt-0.5 text-[10px] text-[#a29a8e]">Your legal questions</p>
                </div>
              </div>
              <button
                onClick={() => navigate('/app/history')}
                className="inline-flex items-center gap-1 text-[10px] font-bold text-[#a17b3f] transition-colors hover:text-[#72501d]"
              >
                View all <ChevronRight size={13} />
              </button>
            </div>

            <div className="flex-1 space-y-2">
              {recentChats.map((chat) => (
                <button
                  key={chat.id}
                  onClick={() => navigate('/app/chat')}
                  className="flex w-full items-center gap-3 rounded-xl border border-transparent p-3 text-left transition-all hover:border-[#eee6d8] hover:bg-[#faf8f3]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f5f0e7] text-[#a47c3e]">
                    <MessageSquare size={17} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-[#302c25]">{chat.title}</p>
                    <p className="mt-1 text-[10px] text-[#a39b8f]">{chat.jurisdiction}</p>
                  </div>
                  <ArrowUpRight size={14} className="shrink-0 text-[#c2b8a8]" />
                </button>
              ))}
            </div>

            <button
              onClick={() => navigate('/app/chat')}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#ded5c7] py-3 text-[11px] font-semibold text-[#98733b] transition-colors hover:border-[#b58b48] hover:bg-[#faf7f0]"
            >
              <Plus size={14} /> Start a new conversation
            </button>
          </motion.section>

          {/* Insights */}
          <motion.section
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.4, delay: 0.26 }}
            className="flex flex-col rounded-2xl border border-[#e9e4da] bg-white p-5 shadow-[0_3px_12px_rgba(30,25,15,0.025)] transition-shadow hover:shadow-[0_12px_28px_rgba(30,25,15,0.05)]"
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf3ed] text-[#62866b]">
                  <Bookmark size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#29251f]">Saved insights</h3>
                  <p className="mt-0.5 text-[10px] text-[#a29a8e]">Important findings</p>
                </div>
              </div>
              <button
                onClick={() => navigate('/app/insights')}
                className="inline-flex items-center gap-1 text-[10px] font-bold text-[#a17b3f] transition-colors hover:text-[#72501d]"
              >
                View all <ChevronRight size={13} />
              </button>
            </div>

            <div className="flex-1 space-y-2">
              {recentInsights.map((insight) => (
                <button
                  key={insight.id}
                  onClick={() => navigate('/app/insights')}
                  className="flex w-full items-center gap-3 rounded-xl border border-transparent p-3 text-left transition-all hover:border-[#eee6d8] hover:bg-[#faf8f3]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#edf3ed] text-[#62866b]">
                    <TrendingUp size={17} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-xs font-semibold text-[#302c25]">{insight.question}</p>
                    <p className="mt-1 text-[10px] text-[#a39b8f]">
                      {insight.jurisdiction} · {insight.date}
                    </p>
                  </div>
                  <ArrowUpRight size={14} className="shrink-0 text-[#c2b8a8]" />
                </button>
              ))}
            </div>

            <button
              onClick={() => navigate('/app/insights')}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#ded5c7] py-3 text-[11px] font-semibold text-[#98733b] transition-colors hover:border-[#b58b48] hover:bg-[#faf7f0]"
            >
              <Bookmark size={14} /> Explore saved insights
            </button>
          </motion.section>
        </div>

        {/* Footer */}
        <div className="mt-9 flex flex-col items-center justify-between gap-3 border-t border-[#e7e1d6] pt-5 sm:flex-row">
          <div className="flex items-center gap-2 text-xs text-[#8e867a]">
            <Scale size={15} className="text-[#ae884a]" />
            <span className="font-medium">Clarity in law. Confidence in decisions.</span>
          </div>
          <p className="text-[10px] text-[#aaa296]">
            NyayaAI provides legal information, not legal representation.
          </p>
        </div>
      </div>
    </div>
  );
}
