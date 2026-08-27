import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, Globe, AlertTriangle, Bookmark, ChevronDown } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { askLegalQuestion, createChatMessageFromResponse } from '@/lib/ai-service';
import { DEMO_DOCUMENT } from '@/lib/demo-data';
import { COUNTRIES, DISCLAIMER_TEXT, type ChatMessage, type Country } from '@/types';
import { Disclaimer } from '@/components/Disclaimer';
import { SourceList } from '@/components/SourceCard';

const SUGGESTED_QUESTIONS = [
  'What is Section 420 of the Indian Penal Code?',
  'What are tenant rights in India?',
  'What does indemnification mean?',
  'What does GDPR say about personal data?',
  'What is Article 21 of the Indian Constitution?',
  'What is the difference between civil and criminal liability?',
];

export function ChatPage() {
  const { profile } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [jurisdiction, setJurisdiction] = useState<Country | ''>(profile?.preferredJurisdiction as Country || '');
  const [showJurisdictionPicker, setShowJurisdictionPicker] = useState(false);
  const [needsJurisdictionBanner, setNeedsJurisdictionBanner] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  async function handleSend(question?: string) {
    const q = (question || input).trim();
    if (!q || loading) return;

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

    try {
      const response = await askLegalQuestion(q, jurisdiction || undefined, null);
      const aiMsg = createChatMessageFromResponse(response);
      setMessages((prev) => [...prev, aiMsg]);
      if (response.needsJurisdiction) {
        setNeedsJurisdictionBanner(true);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-err-${Date.now()}`,
          role: 'assistant',
          content: 'Lexora couldn\'t complete the analysis. Please try again.',
          timestamp: new Date().toISOString(),
          disclaimer: DISCLAIMER_TEXT,
        },
      ]);
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="flex flex-col h-screen lg:h-[calc(100vh-0px)]">
      {/* Header */}
      <div className="border-b border-slate-200 bg-white px-4 sm:px-6 py-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h1 className="font-display text-xl font-bold text-midnight-500 flex items-center gap-2">
                <Sparkles size={20} className="text-indigo-soft" />
                Ask Lexora
              </h1>
              <p className="text-sm text-slate-500 mt-0.5">Ask about legal concepts, laws, contracts, or your document.</p>
            </div>

            {/* Jurisdiction selector */}
            <div className="relative">
              <button
                onClick={() => setShowJurisdictionPicker(!showJurisdictionPicker)}
                className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:border-indigo-soft/30 transition-colors text-sm"
              >
                <Globe size={16} className="text-indigo-soft" />
                <span className="text-midnight-500">{jurisdiction || 'Select jurisdiction'}</span>
                <ChevronDown size={14} className="text-slate-400" />
              </button>
              {showJurisdictionPicker && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl border border-slate-200 shadow-lg z-20 max-h-64 overflow-y-auto animate-fade-in">
                  <button
                    onClick={() => { setJurisdiction(''); setShowJurisdictionPicker(false); }}
                    className="w-full text-left px-3 py-2.5 text-sm text-slate-500 hover:bg-slate-50 rounded-t-xl"
                  >
                    No jurisdiction selected
                  </button>
                  {COUNTRIES.map((c) => (
                    <button
                      key={c.value}
                      onClick={() => { setJurisdiction(c.value); setShowJurisdictionPicker(false); }}
                      className="w-full text-left px-3 py-2.5 text-sm text-midnight-500 hover:bg-slate-50"
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
        <div className="max-w-4xl mx-auto">
          {messages.length === 0 ? (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-brand-soft mb-5">
                <Sparkles size={28} className="text-indigo-soft" />
              </div>
              <h2 className="font-display text-xl font-bold text-midnight-500 mb-2">How can I help you?</h2>
              <p className="text-slate-500 mb-8 max-w-md mx-auto">
                Ask a legal question or try one of these examples to get started.
              </p>
              <div className="grid sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    onClick={() => handleSend(q)}
                    className="card p-4 text-left text-sm text-slate-600 hover:border-indigo-soft/30 hover:scale-[1.01] transition-all"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {messages.map((msg) => (
                <MessageBubble key={msg.id} message={msg} />
              ))}

              {loading && <TypingIndicator />}

              {needsJurisdictionBanner && (
                <div className="flex items-start gap-2.5 bg-amber-50 border border-amber-200 rounded-xl px-4 py-3">
                  <AlertTriangle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-800">
                    This question may depend on your location. Select a jurisdiction above to get a more accurate answer.
                  </p>
                </div>
              )}
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input area */}
      <div className="border-t border-slate-200 bg-white px-4 sm:px-6 py-4">
        <div className="max-w-4xl mx-auto">
          <Disclaimer variant="compact" className="mb-3" />
          <div className="flex items-end gap-3">
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask a legal question..."
                rows={1}
                className="input-field resize-none pr-12 min-h-[48px] max-h-32"
                disabled={loading}
              />
            </div>
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || loading}
              className="btn-primary px-4 py-3 disabled:opacity-40 disabled:cursor-not-allowed"
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user';
  const [saved, setSaved] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
    >
      {/* Avatar */}
      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${isUser ? 'bg-midnight-500' : 'bg-gradient-brand'}`}>
        {isUser ? (
          <span className="text-white text-xs font-semibold">You</span>
        ) : (
          <Sparkles size={16} className="text-white" />
        )}
      </div>

      {/* Message content */}
      <div className={`flex-1 max-w-[85%] ${isUser ? 'text-right' : ''}`}>
        <div className={`inline-block text-left rounded-2xl px-4 py-3 ${isUser ? 'bg-midnight-500 text-white' : 'bg-white border border-slate-200 shadow-sm'}`}>
          {isUser ? (
            <p className="text-sm leading-relaxed">{message.content}</p>
          ) : (
            <FormattedResponse text={message.content} />
          )}
        </div>

        {/* Sources */}
        {!isUser && message.sources && message.sources.length > 0 && (
          <div className="mt-3 max-w-full">
            <SourceList sources={message.sources} />
          </div>
        )}

        {/* Save button for AI messages */}
        {!isUser && (
          <div className="mt-2 flex items-center gap-3">
            <button
              onClick={() => setSaved(!saved)}
              className={`flex items-center gap-1.5 text-xs transition-colors ${saved ? 'text-indigo-soft' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <Bookmark size={12} className={saved ? 'fill-current' : ''} />
              {saved ? 'Saved' : 'Save insight'}
            </button>
            {message.jurisdiction && (
              <span className="text-xs text-slate-400 flex items-center gap-1">
                <Globe size={11} />
                {message.jurisdiction}
              </span>
            )}
          </div>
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
      if (sections[i].trim()) parts.push({ type: 'text', content: sections[i].trim() });
    } else {
      parts.push({ type: 'heading', content: sections[i] });
    }
  }

  return (
    <div className="space-y-2 text-sm">
      {parts.map((part, i) =>
        part.type === 'heading' ? (
          <p key={i} className="font-semibold text-midnight-500 text-xs uppercase tracking-wide mt-3 first:mt-0">
            {part.content}
          </p>
        ) : (
          <p key={i} className="text-slate-700 leading-relaxed whitespace-pre-wrap">
            {part.content}
          </p>
        )
      )}
    </div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex gap-3">
      <div className="w-8 h-8 rounded-full bg-gradient-brand flex items-center justify-center flex-shrink-0">
        <Sparkles size={16} className="text-white" />
      </div>
      <div className="bg-white border border-slate-200 shadow-sm rounded-2xl px-4 py-3">
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-indigo-soft"
              animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1, 0.8] }}
              transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
