import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { History, MessageSquare, Globe, ChevronRight } from 'lucide-react';
import { DEMO_CONVERSATIONS } from '@/lib/demo-data';

export function ChatHistoryPage() {
  const navigate = useNavigate();

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-midnight-500 mb-2">Chat History</h1>
        <p className="text-slate-500">Your past conversations with Lexora AI.</p>
      </div>

      {DEMO_CONVERSATIONS.length === 0 ? (
        <div className="text-center py-16">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-slate-100 mb-4">
            <History size={28} className="text-slate-400" />
          </div>
          <h3 className="font-display font-semibold text-midnight-500 mb-1">No chat history</h3>
          <p className="text-sm text-slate-500 mb-4">Start a conversation to see it here.</p>
          <button onClick={() => navigate('/app/chat')} className="btn-primary">
            <MessageSquare size={18} />
            Ask a Question
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {DEMO_CONVERSATIONS.map((conv, i) => (
            <motion.button
              key={conv.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              onClick={() => navigate('/app/chat')}
              className="w-full text-left card p-5 group hover:scale-[1.01] transition-transform"
            >
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-indigo-soft/10 flex items-center justify-center flex-shrink-0">
                  <MessageSquare size={20} className="text-indigo-soft" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-midnight-500 truncate">{conv.title}</h3>
                  <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                    <span className="flex items-center gap-1">
                      <Globe size={12} />
                      {conv.jurisdiction}
                    </span>
                    <span>{conv.messages.length} messages</span>
                    <span>{new Date(conv.updatedAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <ChevronRight size={18} className="text-slate-300 group-hover:text-indigo-soft group-hover:translate-x-1 transition-all" />
              </div>
            </motion.button>
          ))}
        </div>
      )}
    </div>
  );
}
