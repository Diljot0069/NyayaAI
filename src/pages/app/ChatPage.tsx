import { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Send,
  Sparkles,
  Globe,
  AlertTriangle,
  Bookmark,
  ChevronDown,
  Scale,
  FileSearch,
  ShieldCheck,
  ArrowUpRight,
  Plus,
} from 'lucide-react';

import { useAuth } from '@/lib/auth-context';
import { askLegalQuestion, createChatMessageFromResponse } from '@/lib/ai-service';
import {
  createConversation,
  saveChatMessage,
  getConversation,
  updateConversation,
  saveInsight,
} from '@/lib/chat-service';
import {
  COUNTRIES,
  DISCLAIMER_TEXT,
  type ChatMessage,
  type Country,
} from '@/types';
import { Disclaimer } from '@/components/Disclaimer';
import { SourceList } from '@/components/SourceCard';

const SUGGESTED_QUESTIONS = [
  'What is Article 21 of the Indian Constitution?',
  'What are tenant rights in India?',
  'What does indemnification mean?',
  'What does GDPR say about personal data?',
  'What is Section 420 of the Indian Penal Code?',
  'What is the difference between civil and criminal liability?',
];

export function ChatPage() {
  const { user, profile } = useAuth();
  const { conversationId: routeConversationId } = useParams();
  const navigate = useNavigate();

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingConversation, setLoadingConversation] = useState(false);
  const [jurisdiction, setJurisdiction] = useState<Country | ''>(
    (profile?.preferredJurisdiction as Country) || ''
  );
  const [showJurisdictionPicker, setShowJurisdictionPicker] = useState(false);
  const [needsJurisdictionBanner, setNeedsJurisdictionBanner] = useState(false);
  const [persistenceError, setPersistenceError] = useState('');

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const conversationIdRef = useRef<string | null>(routeConversationId || null);

  // Load a previous conversation when opened from Chat History.
  useEffect(() => {
    let cancelled = false;

    async function loadConversation() {
      if (!user?.id) return;

      if (!routeConversationId) {
        conversationIdRef.current = null;
        setMessages([]);
        setNeedsJurisdictionBanner(false);
        setPersistenceError('');
        setJurisdiction((profile?.preferredJurisdiction as Country) || '');
        setLoadingConversation(false);
        return;
      }

      conversationIdRef.current = routeConversationId;
      setLoadingConversation(true);
      setPersistenceError('');

      try {
        const conversation = await getConversation(user.id, routeConversationId);

        if (cancelled) return;

        if (!conversation) {
          setMessages([]);
          setPersistenceError('This conversation could not be found.');
          return;
        }

        setMessages(conversation.messages || []);

        if (conversation.jurisdiction) {
          setJurisdiction(conversation.jurisdiction as Country);
        }

        setNeedsJurisdictionBanner(false);
      } catch (error) {
        if (!cancelled) {
          console.error('Could not load conversation:', error);
          setPersistenceError('Unable to load this conversation. Please try again.');
        }
      } finally {
        if (!cancelled) setLoadingConversation(false);
      }
    }

    loadConversation();

    return () => {
      cancelled = true;
    };
  }, [routeConversationId, user?.id, profile?.preferredJurisdiction]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  async function handleSend(question?: string) {
    const q = (question || input).trim();

    if (!q || loading || loadingConversation) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: q,
      timestamp: new Date().toISOString(),
      jurisdiction: jurisdiction || undefined,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);
    setNeedsJurisdictionBanner(false);
    setPersistenceError('');

    let activeConversationId = conversationIdRef.current;

    // Create a conversation on the first message.
    if (user?.id && !activeConversationId) {
      try {
        const title = q.length > 65 ? `${q.slice(0, 65)}...` : q;

        const conversation = await createConversation(
          user.id,
          jurisdiction || undefined,
          title
        );

        activeConversationId = conversation.id;
        conversationIdRef.current = conversation.id;

        // Save the user message before navigating to the conversation URL.
        await saveChatMessage(user.id, conversation.id, userMsg);

        navigate(`/app/chat/${conversation.id}`, { replace: true });
      } catch (error) {
        console.error('Could not create or save conversation:', error);
        setPersistenceError(
          'Your question is being processed, but this conversation could not be saved.'
        );
      }
    } else if (user?.id && activeConversationId) {
      try {
        await saveChatMessage(user.id, activeConversationId, userMsg);

        await updateConversation(user.id, activeConversationId, {
          jurisdiction: jurisdiction || undefined,
        });
      } catch (error) {
        console.error('Could not save user message:', error);
        setPersistenceError('Your message could not be saved to chat history.');
      }
    }

    try {
      const response = await askLegalQuestion(
        q,
        jurisdiction || undefined,
        null
      );

      const aiMsg = createChatMessageFromResponse(response);

      setMessages((prev) => [...prev, aiMsg]);

      if (response.needsJurisdiction) {
        setNeedsJurisdictionBanner(true);
      }

      // Save the AI response in the same conversation.
      if (user?.id && activeConversationId) {
        try {
          await saveChatMessage(user.id, activeConversationId, aiMsg);

          await updateConversation(user.id, activeConversationId, {
            jurisdiction: jurisdiction || undefined,
          });
        } catch (error) {
          console.error('Could not save AI response:', error);
          setPersistenceError(
            'The answer was generated, but it could not be saved to chat history.'
          );
        }
      }
    } catch (error) {
      const errorMsg: ChatMessage = {
        id: `msg-err-${Date.now()}`,
        role: 'assistant',
        content:
          error instanceof Error
            ? error.message
            : 'Nyaya AI could not generate an answer. Check that the legal AI service is running and configured, then try again.',
        timestamp: new Date().toISOString(),
        disclaimer: DISCLAIMER_TEXT,
      };

      setMessages((prev) => [...prev, errorMsg]);

      if (user?.id && activeConversationId) {
        try {
          await saveChatMessage(user.id, activeConversationId, errorMsg);
        } catch (saveError) {
          console.error('Could not save error message:', saveError);
        }
      }
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  function startNewChat() {
    if (loading) return;

    conversationIdRef.current = null;
    setMessages([]);
    setInput('');
    setNeedsJurisdictionBanner(false);
    setPersistenceError('');
    setJurisdiction((profile?.preferredJurisdiction as Country) || '');

    navigate('/app/chat');
    inputRef.current?.focus();
  }

  async function handleSaveInsight(message: ChatMessage) {
    if (!user?.id) {
      throw new Error('Please sign in to save an insight.');
    }

    const messageIndex = messages.findIndex((item) => item.id === message.id);

    const previousUserMessage = messages
      .slice(0, messageIndex)
      .reverse()
      .find((item) => item.role === 'user');

    if (!previousUserMessage) {
      throw new Error('The original question could not be found.');
    }

    await saveInsight(user.id, {
      question: previousUserMessage.content,
      answer: message.content,
      documentName: undefined,
      jurisdiction:
        message.jurisdiction || jurisdiction || 'Not specified',
      sources: message.sources || [],
      conversationId: conversationIdRef.current || undefined,
      date: new Date().toISOString(),
    });
  }

  return (
    <div className="flex h-screen min-h-0 flex-col bg-[#faf9f6] lg:h-screen">
      {/* Header */}
      <header className="z-10 border-b border-[#eae5dc] bg-white/95 px-5 py-4 backdrop-blur sm:px-8">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#201f1c] text-[#e7bd70] shadow-sm">
              <Scale size={21} />
            </div>

            <div>
              <h1 className="font-display text-lg font-bold text-[#211f1c]">
                Ask Nyaya AI
              </h1>

              <div className="mt-0.5 flex items-center gap-1.5 text-xs text-[#8c857b]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Your AI legal assistant
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Jurisdiction selector */}
            <div className="relative">
              <button
                onClick={() =>
                  setShowJurisdictionPicker(!showJurisdictionPicker)
                }
                className="flex items-center gap-2 rounded-xl border border-[#e8e1d6] bg-[#faf9f6] px-3 py-2.5 text-xs font-semibold text-[#514b42] transition-colors hover:border-[#c7a66c] sm:text-sm"
              >
                <Globe size={15} className="text-[#ae813b]" />
                <span>{jurisdiction || 'Jurisdiction'}</span>
                <ChevronDown size={14} className="text-[#928a7e]" />
              </button>

              {showJurisdictionPicker && (
                <div className="absolute right-0 top-full z-30 mt-2 max-h-72 w-60 overflow-y-auto rounded-xl border border-[#e8e1d6] bg-white p-1.5 shadow-xl">
                  <button
                    onClick={() => {
                      setJurisdiction('');
                      setShowJurisdictionPicker(false);
                    }}
                    className="w-full rounded-lg px-3 py-2.5 text-left text-sm text-[#8c857b] hover:bg-[#faf8f3]"
                  >
                    No jurisdiction selected
                  </button>

                  {COUNTRIES.map((c) => (
                    <button
                      key={c.value}
                      onClick={() => {
                        setJurisdiction(c.value);
                        setShowJurisdictionPicker(false);
                      }}
                      className={`w-full rounded-lg px-3 py-2.5 text-left text-sm transition-colors hover:bg-[#faf8f3] ${
                        jurisdiction === c.value
                          ? 'bg-[#f8f0e3] font-semibold text-[#986c28]'
                          : 'text-[#37332d]'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={startNewChat}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl bg-[#201f1c] px-3 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#38332c] disabled:opacity-40 sm:px-4 sm:text-sm"
            >
              <Plus size={15} />
              <span className="hidden sm:inline">New chat</span>
            </button>
          </div>
        </div>
      </header>

      {/* Messages area */}
      <main className="min-h-0 flex-1 overflow-y-auto px-4 py-7 sm:px-8">
        <div className="mx-auto max-w-4xl">
          {loadingConversation ? (
            <div className="flex min-h-[40vh] items-center justify-center">
              <div className="flex items-center gap-3 text-sm text-[#8c857b]">
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#e8dfd1] border-t-[#ad813d]" />
                Loading conversation...
              </div>
            </div>
          ) : messages.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="py-8 sm:py-12"
            >
              <div className="mx-auto mb-8 flex max-w-2xl flex-col items-center text-center">
                <div className="relative mb-6 flex h-20 w-20 items-center justify-center rounded-[26px] bg-[#201f1c] text-[#e6bd73] shadow-xl shadow-black/10">
                  <Scale size={34} />
                  <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border-4 border-[#faf9f6] bg-[#c79743] text-white">
                    <Sparkles size={13} />
                  </div>
                </div>

                <span className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#ae813b]">
                  Legal intelligence, made accessible
                </span>

                <h2 className="font-display text-3xl font-bold tracking-tight text-[#211f1c] sm:text-4xl">
                  How can I help you today?
                </h2>

                <p className="mt-4 max-w-lg text-sm leading-7 text-[#817a70] sm:text-base">
                  Ask questions about laws, understand your rights, or explore
                  legal concepts. NyayaAI is here to help you navigate
                  complexity with clarity.
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e8e1d6] bg-white px-3 py-2 text-[10px] font-medium text-[#777065]">
                    <ShieldCheck size={13} className="text-[#ad813d]" />
                    Source-supported answers
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e8e1d6] bg-white px-3 py-2 text-[10px] font-medium text-[#777065]">
                    <Globe size={13} className="text-[#ad813d]" />
                    Multiple jurisdictions
                  </span>
                </div>
              </div>

              {/* Suggested questions */}
              <div className="mx-auto max-w-3xl">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-[0.13em] text-[#8e8578]">
                    Explore a legal topic
                  </h3>
                  <Sparkles size={15} className="text-[#bd944e]" />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {SUGGESTED_QUESTIONS.map((q, i) => (
                    <motion.button
                      key={q}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.045 }}
                      onClick={() => handleSend(q)}
                      className="group flex min-h-[76px] items-center justify-between gap-3 rounded-xl border border-[#e9e3d9] bg-white p-4 text-left shadow-[0_2px_8px_rgba(30,25,15,0.02)] transition-all hover:-translate-y-0.5 hover:border-[#cdb17f] hover:shadow-md"
                    >
                      <span className="text-sm font-medium leading-6 text-[#514b42] transition-colors group-hover:text-[#966b2d]">
                        {q}
                      </span>

                      <ArrowUpRight
                        size={16}
                        className="shrink-0 text-[#b6a78d] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#a77930]"
                      />
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Document shortcut */}
              <div className="mx-auto mt-6 flex max-w-3xl flex-col items-center justify-between gap-3 rounded-xl border border-[#e9e3d9] bg-[#f5f1e9] p-4 sm:flex-row">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#ad813d]">
                    <FileSearch size={19} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-[#39342d]">
                      Have a legal document?
                    </p>
                    <p className="mt-0.5 text-xs text-[#8c8377]">
                      Upload it for a detailed analysis.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/app/analyze')}
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-[#946a2c] transition-colors hover:bg-white"
                >
                  Analyze document <ArrowUpRight size={14} />
                </button>
              </div>
            </motion.div>
          ) : (
            <div className="space-y-7 pb-6">
              {messages.map((msg) => (
                <MessageBubble
                  key={msg.id}
                  message={msg}
                  onSaveInsight={() => handleSaveInsight(msg)}
                />
              ))}

              {loading && <TypingIndicator />}

              {needsJurisdictionBanner && (
                <div className="flex items-start gap-3 rounded-xl border border-[#e8d5ad] bg-[#fbf4e7] px-4 py-3">
                  <AlertTriangle
                    size={18}
                    className="mt-0.5 shrink-0 text-[#ad813b]"
                  />
                  <p className="text-sm leading-6 text-[#785b2e]">
                    This question may depend on your location. Select a
                    jurisdiction above to get a more accurate answer.
                  </p>
                </div>
              )}
            </div>
          )}

          {persistenceError && (
            <div className="mt-4 rounded-xl border border-[#e8d5ad] bg-[#fbf4e7] px-4 py-3 text-xs leading-5 text-[#785b2e]">
              {persistenceError}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Composer */}
      <footer className="z-10 border-t border-[#eae5dc] bg-white px-4 pb-4 pt-3 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <Disclaimer variant="compact" className="mb-3" />

          <div className="flex items-end gap-2 rounded-2xl border border-[#e5ded2] bg-[#faf9f6] p-2 shadow-[0_4px_18px_rgba(30,25,15,0.035)] transition-colors focus-within:border-[#c6a56e] focus-within:ring-2 focus-within:ring-[#c6a56e]/10">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask NyayaAI anything about the law..."
              rows={1}
              className="max-h-32 min-h-[48px] flex-1 resize-none bg-transparent px-3 py-3 text-sm leading-6 text-[#302c27] outline-none placeholder:text-[#aaa398] disabled:opacity-50"
              disabled={loading || loadingConversation}
            />

            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || loading || loadingConversation}
              className="mb-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#201f1c] text-[#e9c47f] shadow-md transition-all hover:bg-[#39342d] disabled:cursor-not-allowed disabled:opacity-35"
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </div>

          <div className="mt-2 flex items-center justify-between px-1">
            <span className="text-[10px] text-[#aaa398]">
              Enter to send · Shift + Enter for a new line
            </span>

            <span className="flex items-center gap-1 text-[10px] text-[#aaa398]">
              <ShieldCheck size={12} />
              NyayaAI Legal Assistant
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function MessageBubble({
  message,
  onSaveInsight,
}: {
  message: ChatMessage;
  onSaveInsight: () => Promise<void>;
}) {
  const isUser = message.role === 'user';
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  async function handleSave() {
    if (saved || saving) return;

    setSaving(true);
    setSaveError('');

    try {
      await onSaveInsight();
      setSaved(true);
    } catch (error) {
      console.error('Could not save insight:', error);
      setSaveError(
        error instanceof Error ? error.message : 'Could not save this insight.'
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 sm:gap-4 ${isUser ? 'flex-row-reverse' : ''}`}
    >
      {/* Avatar */}
      <div
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
          isUser
            ? 'bg-[#201f1c] text-white'
            : 'bg-[#201f1c] text-[#e8bd70]'
        }`}
      >
        {isUser ? (
          <span className="text-[10px] font-bold">YOU</span>
        ) : (
          <Scale size={17} />
        )}
      </div>

      {/* Message */}
      <div className={`min-w-0 flex-1 ${isUser ? 'text-right' : ''}`}>
        <div
          className={`inline-block max-w-[95%] rounded-2xl px-4 py-4 text-left sm:max-w-[90%] sm:px-5 ${
            isUser
              ? 'rounded-tr-sm bg-[#25231f] text-white shadow-sm'
              : 'rounded-tl-sm border border-[#eae5dc] bg-white text-[#39352f] shadow-[0_3px_12px_rgba(30,25,15,0.035)]'
          }`}
        >
          {isUser ? (
            <p className="whitespace-pre-wrap text-sm leading-7">
              {message.content}
            </p>
          ) : (
            <FormattedResponse text={message.content} />
          )}
        </div>

        {/* Sources */}
        {!isUser && message.sources && message.sources.length > 0 && (
          <div className="mt-4 max-w-full text-left">
            <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.14em] text-[#9b783f]">
              <FileSearch size={13} />
              Retrieved legal sources
            </div>
            <SourceList sources={message.sources} />
          </div>
        )}

        {/* Actions */}
        {!isUser && (
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <button
              onClick={handleSave}
              disabled={saved || saving}
              className={`flex items-center gap-1.5 text-xs font-medium transition-colors disabled:cursor-default ${
                saved
                  ? 'text-[#a47a35]'
                  : 'text-[#aaa398] hover:text-[#78684c]'
              }`}
            >
              <Bookmark
                size={13}
                className={saved ? 'fill-current' : ''}
              />
              {saving ? 'Saving...' : saved ? 'Saved' : 'Save insight'}
            </button>

            {message.jurisdiction && (
              <span className="flex items-center gap-1.5 text-xs text-[#aaa398]">
                <Globe size={12} />
                {message.jurisdiction}
              </span>
            )}
          </div>
        )}

        {saveError && (
          <p className="mt-2 text-left text-xs text-red-600">{saveError}</p>
        )}
      </div>
    </motion.div>
  );
}

function FormattedResponse({ text }: { text: string }) {
  const sections = text.split(/\*\*(.+?)\*\*/g).filter(Boolean);

  const parts: { type: 'heading' | 'text'; content: string }[] = [];

  for (let i = 0; i < sections.length; i++) {
    if (i % 2 === 0) {
      if (sections[i].trim()) {
        parts.push({ type: 'text', content: sections[i].trim() });
      }
    } else {
      parts.push({ type: 'heading', content: sections[i].trim() });
    }
  }

  return (
    <div className="space-y-3 text-sm normal-case">
      {parts.map((part, i) =>
        part.type === 'heading' ? (
          <p
            key={i}
            className="mt-5 border-b border-[#eee8de] pb-2 text-sm font-bold tracking-normal text-[#966d30] first:mt-0"
          >
            {part.content}
          </p>
        ) : (
          <p
            key={i}
            className="whitespace-pre-wrap text-sm leading-7 text-[#514b42] normal-case"
          >
            {part.content}
          </p>
        )
      )}
    </div>
  );
}

function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-3 sm:gap-4"
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#201f1c] text-[#e8bd70]">
        <Scale size={17} />
      </div>

      <div className="rounded-2xl rounded-tl-sm border border-[#eae5dc] bg-white px-5 py-4 shadow-sm">
        <div className="mb-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#9a8c75]">
          NyayaAI is thinking
        </div>

        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="h-2 w-2 rounded-full bg-[#b78c47]"
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
