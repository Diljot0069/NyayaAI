
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  History,
  MessageSquare,
  Globe,
  Search,
  CalendarDays,
  MessagesSquare,
  Trash2,
  ArrowUpRight,
  Plus,
  ShieldCheck,
  X,
  Clock3,
  Loader2,
  AlertCircle,
} from 'lucide-react';

import { useAuth } from '@/lib/auth-context';
import {
  getConversations,
  getConversation,
  deleteConversation,
} from '@/lib/chat-service';
import type { Conversation } from '@/types';

interface HistoryItem extends Conversation {
  messageCount: number;
}

export function ChatHistoryPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [search, setSearch] = useState('');
  const [conversations, setConversations] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function loadHistory() {
      if (!user) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setError('');

      try {
        const savedConversations = await getConversations(user.id);

        const historyItems = await Promise.all(
          savedConversations.map(async (conversation) => {
            const completeConversation = await getConversation(
              user.id,
              conversation.id,
            );

            return {
              ...conversation,
              messageCount: completeConversation.messages.length,
            };
          }),
        );

        if (active) {
          setConversations(historyItems);
        }
      } catch (err) {
        console.error('Failed to load chat history:', err);

        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load your conversation history.',
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadHistory();

    return () => {
      active = false;
    };
  }, [user]);

  const totalMessages = useMemo(
    () =>
      conversations.reduce(
        (total, conversation) => total + conversation.messageCount,
        0,
      ),
    [conversations],
  );

  const jurisdictionCount = useMemo(
    () =>
      new Set(
        conversations
          .map((conversation) => conversation.jurisdiction)
          .filter(Boolean),
      ).size,
    [conversations],
  );

  const filtered = conversations.filter((conversation) => {
    const query = search.toLowerCase();

    return (
      conversation.title.toLowerCase().includes(query) ||
      (conversation.jurisdiction ?? '').toLowerCase().includes(query)
    );
  });

  async function removeConversation(id: string) {
    if (!user || deletingId) return;

    const confirmed = window.confirm(
      'Permanently delete this conversation and all its messages?',
    );

    if (!confirmed) return;

    setDeletingId(id);
    setError('');

    try {
      await deleteConversation(user.id, id);

      setConversations((previous) =>
        previous.filter((conversation) => conversation.id !== id),
      );
    } catch (err) {
      console.error('Failed to delete conversation:', err);

      setError(
        err instanceof Error
          ? err.message
          : 'Unable to delete this conversation.',
      );
    } finally {
      setDeletingId(null);
    }
  }

  function formatDate(date: string) {
    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return date;

    return parsed.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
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
            <History size={13} className="text-[#a87932]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#986c28]">
              Your conversation archive
            </span>
          </div>

          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-[#211f1b] sm:text-4xl">
                Chat History
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#817a70] sm:text-base">
                Revisit your legal questions, explore previous answers and
                continue where you left off.
              </p>
            </div>

            <button
              onClick={() => navigate('/app/chat')}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#211f1b] px-5 py-3 text-sm font-semibold text-white shadow-[0_6px_16px_rgba(30,25,15,0.12)] transition-all hover:-translate-y-0.5 hover:bg-[#39342d]"
            >
              <Plus size={17} />
              New conversation
              <ArrowUpRight size={15} className="text-[#e7bd73]" />
            </button>
          </div>
        </motion.div>

        {/* Statistics */}
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <StatCard
            icon={MessagesSquare}
            label="Conversations"
            value={conversations.length}
            description="Your legal discussions"
            tone="gold"
          />
          <StatCard
            icon={MessageSquare}
            label="Total messages"
            value={totalMessages}
            description="Questions and responses"
            tone="green"
          />
          <StatCard
            icon={Globe}
            label="Jurisdictions"
            value={jurisdictionCount}
            description="Legal regions represented"
            tone="blue"
          />
        </div>

        {/* Errors */}
        {error && (
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
            <AlertCircle size={18} className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Conversation library */}
        <section>
          <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-xl font-bold text-[#25221e]">
                Your conversations
              </h2>
              <p className="mt-1 text-xs text-[#91897e]">
                Find and revisit your previous legal discussions.
              </p>
            </div>

            <span className="text-xs text-[#91897e]">
              {filtered.length}{' '}
              {filtered.length === 1 ? 'conversation' : 'conversations'} found
            </span>
          </div>

          {/* Search */}
          <div className="mb-5 rounded-2xl border border-[#e9e2d7] bg-white p-3 shadow-[0_4px_18px_rgba(30,25,15,0.025)]">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a39b8f]"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search conversations or jurisdictions..."
                className="h-12 w-full rounded-xl border border-[#e9e3d9] bg-[#faf9f6] pl-11 pr-11 text-sm text-[#302c27] outline-none transition-all placeholder:text-[#aaa398] focus:border-[#c5a16a] focus:bg-white focus:ring-4 focus:ring-[#c5a16a]/10"
              />

              {search && (
                <button
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#a39b8f] hover:text-[#302c27]"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          {/* Loading */}
          {loading ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-[#e9e2d7] bg-white py-20">
              <Loader2 size={30} className="animate-spin text-[#a87932]" />
              <p className="mt-4 text-sm text-[#91897e]">
                Loading your conversations...
              </p>
            </div>
          ) : filtered.length === 0 ? (
            /* Empty state */
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-[#e9e2d7] bg-white px-5 py-20 text-center shadow-sm"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f8f0e3] text-[#a87932]">
                {search ? <Search size={27} /> : <History size={27} />}
              </div>

              <h3 className="font-display text-lg font-bold text-[#302c27]">
                {search
                  ? 'No matching conversations'
                  : 'Your conversation history is empty'}
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#91897e]">
                {search
                  ? 'Try another keyword or clear your search to see all conversations.'
                  : 'Start asking NyayaAI legal questions and your conversations will appear here.'}
              </p>

              {search ? (
                <button
                  onClick={() => setSearch('')}
                  className="mt-5 rounded-xl bg-[#211f1b] px-5 py-3 text-sm font-semibold text-white hover:bg-[#39342d]"
                >
                  Clear search
                </button>
              ) : (
                <button
                  onClick={() => navigate('/app/chat')}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#211f1b] px-5 py-3 text-sm font-semibold text-white hover:bg-[#39342d]"
                >
                  <MessageSquare size={16} />
                  Ask a question
                </button>
              )}
            </motion.div>
          ) : (
            /* Conversation cards */
            <div className="grid gap-4">
              <AnimatePresence mode="popLayout">
                {filtered.map((conv, i) => (
                  <motion.article
                    key={conv.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.3, delay: i * 0.045 }}
                    className="group overflow-hidden rounded-2xl border border-[#e9e2d7] bg-white shadow-[0_5px_20px_rgba(30,25,15,0.025)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#d5c3a3] hover:shadow-[0_12px_30px_rgba(30,25,15,0.06)]"
                  >
                    <div className="flex items-center gap-4 p-5 sm:p-6">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#211f1b] text-[#e7bd73] shadow-sm">
                        <MessageSquare size={21} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="mb-1 flex flex-wrap items-center gap-2">
                          <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#a87932]">
                            Legal conversation
                          </span>
                          <span className="h-1 w-1 rounded-full bg-[#d8c6a7]" />
                          <span className="text-[10px] text-[#a39b8f]">
                            {conv.messageCount} messages
                          </span>
                        </div>

                        <h3 className="truncate font-display text-base font-bold text-[#302c27] transition-colors group-hover:text-[#a87932] sm:text-lg">
                          {conv.title}
                        </h3>

                        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-[#91897e]">
                          <span className="inline-flex items-center gap-1.5">
                            <Globe size={12} />
                            {conv.jurisdiction || 'Not specified'}
                          </span>

                          <span className="inline-flex items-center gap-1.5">
                            <CalendarDays size={12} />
                            {formatDate(conv.updatedAt)}
                          </span>

                          <span className="inline-flex items-center gap-1.5">
                            <Clock3 size={12} />
                            Last activity
                          </span>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          onClick={() => removeConversation(conv.id)}
                          disabled={deletingId === conv.id}
                          title="Delete conversation"
                          aria-label="Delete conversation"
                          className="flex h-9 w-9 items-center justify-center rounded-lg text-[#aaa398] transition-all hover:bg-rose-50 hover:text-rose-600 disabled:opacity-40"
                        >
                          {deletingId === conv.id ? (
                            <Loader2 size={16} className="animate-spin" />
                          ) : (
                            <Trash2 size={16} />
                          )}
                        </button>

                        <button
                          onClick={() =>
                            navigate(`/app/chat/${conv.id}`)
                          }
                          title="Open chat"
                          aria-label="Open conversation"
                          className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#f8f0e3] text-[#a87932] transition-all hover:bg-[#211f1b] hover:text-[#e7bd73]"
                        >
                          <ArrowUpRight size={17} />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#eee9e0] bg-[#fbfaf7] px-5 py-3 sm:px-6">
                      <span className="inline-flex items-center gap-1.5 text-[10px] text-[#91897e]">
                        <ShieldCheck size={13} className="text-[#a87932]" />
                        Your legal workspace
                      </span>

                      <button
                        onClick={() =>
                          navigate(`/app/chat/${conv.id}`)
                        }
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#a87932] transition-colors hover:text-[#76501e]"
                      >
                        Open conversation
                        <ArrowUpRight size={13} />
                      </button>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          )}
        </section>

        {/* Footer */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-[#e9e3d9] pt-5 sm:flex-row">
          <div className="flex items-center gap-2 text-[11px] text-[#969087]">
            <ShieldCheck size={14} className="text-[#a87932]" />
            Your personal conversation archive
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
