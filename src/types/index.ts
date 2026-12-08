export type AttentionLevel = 'low' | 'moderate' | 'high';

export type ClauseCategory =
  | 'Financial Risk'
  | 'Termination'
  | 'Liability'
  | 'Privacy'
  | 'Restrictions'
  | 'Dispute Resolution'
  | 'Ambiguity';

export type Severity = 'low' | 'moderate' | 'high';

export interface LegalSource {
  title: string;
  url?: string;
  lastVerified?: string;
  excerpt?: string;
  year?: string;
}

export interface Clause {
  id: string;
  title: string;
  category: ClauseCategory;
  severity: Severity;
  page: number;
  originalText: string;
  explanation: string;
  whyItMatters: string;
  questionsToConsider: string[];
  highlightColor?: string;
}

export interface DocumentAnalysis {
  id: string;
  documentId: string;
  documentType: string;
  jurisdiction: string;
  summary: string;
  attentionLevel: AttentionLevel;
  parties: string[];
  importantDates: { label: string; date: string; description?: string }[];
  financialObligations: { label: string; amount: string; frequency?: string }[];
  clauses: Clause[];
  sources: LegalSource[];
  disclaimer: string;
  createdAt: string;
}

export interface LegalDocument {
  id: string;
  userId: string;
  name: string;
  type: string;
  category: string;
  jurisdiction: string;
  uploadDate: string;
  lastAnalyzed: string;
  attentionLevel: AttentionLevel;
  fileSize: string;
  pageCount: number;
  analysis?: DocumentAnalysis;
  isDemo?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  documentId?: string;
  jurisdiction?: string;
  sources?: LegalSource[];
  disclaimer?: string;
}

export interface Conversation {
  id: string;
  userId: string;
  title: string;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
  jurisdiction?: string;
  documentId?: string;
}

export interface SavedInsight {
  id: string;
  userId: string;
  question: string;
  answer: string;
  documentName?: string;
  jurisdiction: string;
  date: string;
  sources?: LegalSource[];
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  avatarUrl?: string;
  preferredJurisdiction: string;
  preferredLanguage: string;
  createdAt: string;
}

export interface LegalAIResponse {
  shortAnswer: string;
  explanation: string;
  relevantLaw: string;
  jurisdiction: string;
  whatThisMeansForYou: string;
  potentialIssues: string;
  sources: LegalSource[];
  whenToConsultLawyer: string;
  disclaimer: string;
  needsJurisdiction?: boolean;
}

export type Country =
  | 'India'
  | 'United States'
  | 'United Kingdom'
  | 'Canada'
  | 'Australia'
  | 'Germany'
  | 'France'
  | 'Singapore'
  | 'UAE'
  | 'Other';

export const COUNTRIES: { value: Country; label: string }[] = [
  { value: 'India', label: 'India' },
  { value: 'United States', label: 'United States' },
  { value: 'United Kingdom', label: 'United Kingdom' },
  { value: 'Canada', label: 'Canada' },
  { value: 'Australia', label: 'Australia' },
  { value: 'Germany', label: 'Germany' },
  { value: 'France', label: 'France' },
  { value: 'Singapore', label: 'Singapore' },
  { value: 'UAE', label: 'UAE' },
  { value: 'Other', label: 'Other' },
];

export const CLAUSE_CATEGORY_COLORS: Record<ClauseCategory, { bg: string; text: string; border: string; dot: string }> = {
  'Financial Risk': { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', dot: 'bg-amber-500' },
  'Termination': { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200', dot: 'bg-rose-500' },
  'Liability': { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200', dot: 'bg-orange-500' },
  'Privacy': { bg: 'bg-violet-50', text: 'text-violet-700', border: 'border-violet-200', dot: 'bg-violet-500' },
  'Restrictions': { bg: 'bg-sky-50', text: 'text-sky-700', border: 'border-sky-200', dot: 'bg-sky-500' },
  'Dispute Resolution': { bg: 'bg-teal-50', text: 'text-teal-700', border: 'border-teal-200', dot: 'bg-teal-500' },
  'Ambiguity': { bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-300', dot: 'bg-slate-500' },
};

export const ATTENTION_LEVEL_CONFIG: Record<AttentionLevel, { label: string; bg: string; text: string; border: string; bar: string }> = {
  low: { label: 'Low Attention', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', bar: 'bg-emerald-500' },
  moderate: { label: 'Moderate Attention', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', bar: 'bg-amber-500' },
  high: { label: 'High Attention', bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200', bar: 'bg-rose-500' },
};

export const SEVERITY_CONFIG: Record<Severity, { label: string; bg: string; text: string }> = {
  low: { label: 'Low', bg: 'bg-emerald-50', text: 'text-emerald-700' },
  moderate: { label: 'Moderate', bg: 'bg-amber-50', text: 'text-amber-700' },
  high: { label: 'High', bg: 'bg-rose-50', text: 'text-rose-700' },
};

export const DISCLAIMER_TEXT =
  'Nyaya AI provides general legal information and document analysis for informational purposes. It does not provide legal representation or establish an attorney-client relationship. Laws vary by jurisdiction and may change over time. For decisions involving significant legal rights, obligations, money, or risk, consult a qualified legal professional.';
