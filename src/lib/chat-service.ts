
import { supabase, supabaseConfigured } from '@/lib/supabase';
import type {
  Conversation,
  ChatMessage,
  SavedInsight,
  LegalSource,
} from '@/types';

function ensureSupabase() {
  if (!supabaseConfigured) {
    throw new Error('Supabase is not configured.');
  }
}


function mapConversation(row: any): Conversation {
  return {
    id: row.id,
    userId: row.user_id,
    title: row.title,
    messages: [],
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    jurisdiction: row.jurisdiction ?? undefined,
    documentId: row.document_id ?? undefined,
  };
}


function mapMessage(row: any): ChatMessage {
  return {
    id: row.id,
    role: row.role,
    content: row.content,
    timestamp: row.message_timestamp,
    documentId: row.document_id ?? undefined,
    jurisdiction: row.jurisdiction ?? undefined,
    sources: (row.sources ?? []) as LegalSource[],
    disclaimer: row.disclaimer ?? undefined,
  };
}


export async function createConversation(
  userId: string,
  jurisdiction?: string,
  title = 'New conversation',
): Promise<Conversation> {
  ensureSupabase();

  const { data, error } = await supabase
    .from('conversations')
    .insert({
      user_id: userId,
      title,
      jurisdiction: jurisdiction || null,
    })
    .select()
    .single();

  if (error) throw error;

  return mapConversation(data);
}


export async function saveChatMessage(
  userId: string,
  conversationId: string,
  message: ChatMessage,
): Promise<ChatMessage> {
  ensureSupabase();

  const { data, error } = await supabase
    .from('chat_messages')
    .insert({
      user_id: userId,
      conversation_id: conversationId,
      role: message.role,
      content: message.content,
      message_timestamp: message.timestamp,
      document_id: message.documentId ?? null,
      jurisdiction: message.jurisdiction ?? null,
      sources: message.sources ?? [],
      disclaimer: message.disclaimer ?? null,
    })
    .select()
    .single();

  if (error) throw error;

  return mapMessage(data);
}


export async function getConversations(
  userId: string,
): Promise<Conversation[]> {
  ensureSupabase();

  const { data, error } = await supabase
    .from('conversations')
    .select('*')
    .eq('user_id', userId)
    .order('updated_at', { ascending: false });

  if (error) throw error;

  return (data ?? []).map(mapConversation);
}

// Load one conversation and its messages
export async function getConversation(
  userId: string,
  conversationId: string,
): Promise<Conversation> {
  ensureSupabase();

  const { data: conversation, error: conversationError } = await supabase
    .from('conversations')
    .select('*')
    .eq('id', conversationId)
    .eq('user_id', userId)
    .single();

  if (conversationError) throw conversationError;

  const { data: messages, error: messagesError } = await supabase
    .from('chat_messages')
    .select('*')
    .eq('conversation_id', conversationId)
    .eq('user_id', userId)
    .order('message_timestamp', { ascending: true });

  if (messagesError) throw messagesError;

  return {
    ...mapConversation(conversation),
    messages: (messages ?? []).map(mapMessage),
  };
}

export async function updateConversation(
  userId: string,
  conversationId: string,
  updates: {
    title?: string;
    jurisdiction?: string;
    documentId?: string;
  },
): Promise<void> {
  ensureSupabase();

  const updateData: Record<string, unknown> = {
    updated_at: new Date().toISOString(),
  };

  if (updates.title !== undefined) updateData.title = updates.title;
  if (updates.jurisdiction !== undefined) {
    updateData.jurisdiction = updates.jurisdiction || null;
  }
  if (updates.documentId !== undefined) {
    updateData.document_id = updates.documentId || null;
  }

  const { error } = await supabase
    .from('conversations')
    .update(updateData)
    .eq('id', conversationId)
    .eq('user_id', userId);

  if (error) throw error;
}


export async function deleteConversation(
  userId: string,
  conversationId: string,
): Promise<void> {
  ensureSupabase();

  const { error } = await supabase
    .from('conversations')
    .delete()
    .eq('id', conversationId)
    .eq('user_id', userId);

  if (error) throw error;
}


export async function saveInsight(
  userId: string,
  insight: {
    question: string;
    answer: string;
    jurisdiction?: string;
    sources?: LegalSource[];
    conversationId?: string;
    documentName?: string;
  },
): Promise<SavedInsight> {
  ensureSupabase();

  const { data, error } = await supabase
    .from('saved_insights')
    .insert({
      user_id: userId,
      conversation_id: insight.conversationId ?? null,
      question: insight.question,
      answer: insight.answer,
      jurisdiction: insight.jurisdiction ?? '',
      sources: insight.sources ?? [],
      document_name: insight.documentName ?? null,
    })
    .select()
    .single();

  if (error) throw error;

  return {
    id: data.id,
    userId: data.user_id,
    question: data.question,
    answer: data.answer,
    jurisdiction: data.jurisdiction,
    documentName: data.document_name ?? undefined,
    date: data.created_at,
    sources: (data.sources ?? []) as LegalSource[],
  };
}


export async function getSavedInsights(
  userId: string,
): Promise<SavedInsight[]> {
  ensureSupabase();

  const { data, error } = await supabase
    .from('saved_insights')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return (data ?? []).map((row) => ({
    id: row.id,
    userId: row.user_id,
    question: row.question,
    answer: row.answer,
    jurisdiction: row.jurisdiction,
    documentName: row.document_name ?? undefined,
    date: row.created_at,
    sources: (row.sources ?? []) as LegalSource[],
  }));
}


export async function deleteSavedInsight(
  userId: string,
  insightId: string,
): Promise<void> {
  ensureSupabase();

  const { error } = await supabase
    .from('saved_insights')
    .delete()
    .eq('id', insightId)
    .eq('user_id', userId);

  if (error) throw error;
}
