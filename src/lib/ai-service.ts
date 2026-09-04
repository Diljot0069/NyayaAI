import type {
  LegalAIResponse,
  Clause,
  DocumentAnalysis,
  LegalSource,
  Country,
  ChatMessage,
} from '@/types';
import { DISCLAIMER_TEXT } from '@/types';
import { DEMO_DOCUMENT } from '@/lib/demo-data';

const pythonApiUrl = (import.meta.env.VITE_PYTHON_API_URL ?? '').trim().replace(/\/$/, '');

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function askPythonApi(question: string, jurisdiction?: string): Promise<LegalAIResponse | null> {
  if (!pythonApiUrl) return null;

  try {
    const response = await fetch(`${pythonApiUrl}/api/legal/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, jurisdiction: jurisdiction || '' }),
    });

    if (!response.ok) return null;
    return (await response.json()) as LegalAIResponse;
  } catch {
    return null;
  }
}

const KNOWLEDGE_BASE: {
  keywords: string[];
  response: (jurisdiction: string) => LegalAIResponse;
}[] = [
  {
    keywords: ['section 420', 'ipc 420', 'indian penal code 420', 'cheating'],
    response: (jurisdiction) => ({
      shortAnswer:
        'Section 420 of the Indian Penal Code deals with cheating and dishonestly inducing delivery of property. It punishes a person who cheats another and thereby induces the deceived person to deliver any property or consent to retain it.',
      explanation:
        'Section 420 IPC makes it an offense to cheat someone in a way that causes them to hand over property or valuable security. The key elements are: (1) deception or fraudulent intention, (2) inducing the victim to deliver property, and (3) the offender acting dishonestly at the time of the deception. It is a cognizable, non-bailable, and non-compoundable offense.',
      relevantLaw:
        'Indian Penal Code, 1860 — Section 420 (Cheating and dishonestly inducing delivery of property). Punishment: imprisonment up to 7 years and fine.',
      jurisdiction: jurisdiction || 'India',
      whatThisMeansForYou:
        'If someone has deceived you into handing over money or property through false promises or misrepresentation, you may be able to file a criminal complaint under Section 420 IPC. You can also file a civil suit for recovery of the property or damages.',
      potentialIssues:
        'The distinction between civil fraud and criminal cheating under Section 420 can be subtle. Mere breach of contract does not automatically constitute cheating — there must be evidence of fraudulent or dishonest intention at the time of the transaction. The burden of proof is on the prosecution.',
      sources: [
        { title: 'Indian Penal Code, 1860, Section 420', url: 'https://www.indiacode.nic.in/', lastVerified: '2026-08-01' },
      ],
      whenToConsultLawyer:
        'If you are considering filing a criminal complaint for cheating, or if someone has accused you under Section 420, consult a criminal defense lawyer immediately. The consequences include potential imprisonment and a criminal record.',
      disclaimer: DISCLAIMER_TEXT,
    }),
  },
  {
    keywords: ['article 21', 'constitution of india', 'right to life', 'personal liberty'],
    response: (jurisdiction) => ({
      shortAnswer:
        'Article 21 of the Constitution of India guarantees that no person shall be deprived of their life or personal liberty except according to the procedure established by law. It is one of the most fundamental and expansively interpreted rights in Indian constitutional law.',
      explanation:
        'Article 21 states: "No person shall be deprived of his life or personal liberty except according to procedure established by law." The Supreme Court of India has interpreted this broadly to include the right to live with human dignity, the right to a clean environment, the right to livelihood, the right to privacy (recognized as a fundamental right in K.S. Puttaswamy v. Union of India, 2017), the right to health, the right to education, and many other derivative rights.',
      relevantLaw:
        'Constitution of India, Article 21 — Protection of Life and Personal Liberty. Interpreted in Maneka Gandhi v. Union of India (1978) and K.S. Puttaswamy v. Union of India (2017).',
      jurisdiction: jurisdiction || 'India',
      whatThisMeansForYou:
        'Article 21 protects you against arbitrary deprivation of life or liberty by the state. Any law or state action that affects your life or liberty must follow a fair, just, and reasonable procedure. You can approach the Supreme Court (under Article 32) or High Courts (under Article 226) if this right is violated.',
      potentialIssues:
        'Article 21 protections apply primarily against state action, not private parties. The scope of what constitutes "life" and "personal liberty" is continuously evolving through judicial interpretation. Procedural due process requirements can be complex in practice.',
      sources: [
        { title: 'Constitution of India, Article 21', url: 'https://www.constitutionofindia.net/', lastVerified: '2026-08-01' },
        { title: 'K.S. Puttaswamy v. Union of India, (2017) 10 SCC 1' },
      ],
      whenToConsultLawyer:
        'If you believe the state has violated your right to life, liberty, privacy, or dignity, consult a constitutional law or human rights lawyer. These cases often involve writ petitions and require specialized legal expertise.',
      disclaimer: DISCLAIMER_TEXT,
    }),
  },
  {
    keywords: ['gdpr', 'personal data', 'general data protection', 'data protection regulation'],
    response: (jurisdiction) => ({
      shortAnswer:
        'The GDPR (General Data Protection Regulation) is a comprehensive data protection law enacted by the European Union that governs how personal data of individuals in the EU is collected, processed, and stored. It grants individuals significant rights over their personal data.',
      explanation:
        'The GDPR defines personal data as any information relating to an identified or identifiable natural person. It establishes principles for lawful processing, requires explicit consent in many cases, and grants rights including access, rectification, erasure ("right to be forgotten"), data portability, and objection. Organizations must report data breaches within 72 hours. Non-compliance can result in fines of up to €20 million or 4% of global annual turnover.',
      relevantLaw:
        'Regulation (EU) 2016/679 — General Data Protection Regulation (GDPR), effective May 25, 2018. Key articles: Article 5 (principles), Article 6 (lawfulness), Article 7 (consent), Article 15-22 (data subject rights).',
      jurisdiction: jurisdiction || 'European Union / EEA',
      whatThisMeansForYou:
        'If you are in the EU/EEA, you have rights to access your data, request corrections, request deletion, and know how your data is being used. If you run a business handling EU personal data, you must comply regardless of where your business is located.',
      potentialIssues:
        'The GDPR has extraterritorial reach — it applies to any organization processing EU residents data, even if based outside the EU. Determining what constitutes "personal data" versus anonymous data can be complex. Consent management and records of processing activities require ongoing effort.',
      sources: [
        { title: 'GDPR — Regulation (EU) 2016/679', url: 'https://gdpr-info.eu/', lastVerified: '2026-08-01' },
        { title: 'European Data Protection Board (EDPB) Guidelines', url: 'https://edpb.europa.eu/' },
      ],
      whenToConsultLawyer:
        'If your business processes personal data of EU residents, consult a data protection lawyer to ensure compliance. If your data protection rights have been violated, consult a privacy law attorney.',
      disclaimer: DISCLAIMER_TEXT,
    }),
  },
  {
    keywords: ['tenant rights', 'renter rights', 'landlord tenant'],
    response: (jurisdiction) => ({
      shortAnswer:
        'Tenant rights vary significantly by jurisdiction. They generally include protection against unlawful eviction, the right to a habitable dwelling, regulation of security deposits, and restrictions on arbitrary rent increases. The specific rights and remedies depend on the applicable state or national law.',
      explanation:
        'Most jurisdictions provide tenants with fundamental protections: (1) the right to live in a habitable property with basic amenities, (2) protection against eviction without proper notice and legal process, (3) regulation of security deposit amounts and refund timelines, (4) restrictions on arbitrary or excessive rent increases, and (5) the right to privacy against unreasonable landlord entry. The exact rules, notice periods, and remedies differ between jurisdictions.',
      relevantLaw: getTenantLawByJurisdiction(jurisdiction),
      jurisdiction: jurisdiction || 'Not specified',
      whatThisMeansForYou:
        jurisdiction
          ? `Under ${jurisdiction} law, you have specific protections as a tenant. Understanding these rights can help you negotiate better lease terms and protect yourself against unfair practices.`
          : 'Your rights as a tenant depend on where you live. Different states and countries have very different rules regarding deposits, eviction, and rent increases.',
      potentialIssues:
        'Tenant protection laws often have exceptions for different types of tenancies (residential vs. commercial, short-term vs. long-term). Some laws are outdated and may not reflect current market practices. Enforcement mechanisms vary in effectiveness.',
      sources: getTenantSources(jurisdiction),
      whenToConsultLawyer:
        'If you are facing eviction, your landlord is withholding your deposit unfairly, or you believe your tenant rights are being violated, consult a landlord-tenant lawyer in your jurisdiction.',
      disclaimer: DISCLAIMER_TEXT,
      needsJurisdiction: !jurisdiction,
    }),
  },
  {
    keywords: ['indemnification', 'indemnity', 'hold harmless'],
    response: (jurisdiction) => ({
      shortAnswer:
        'Indemnification is a contractual provision where one party agrees to compensate the other for certain damages, losses, or liabilities that may arise. It is essentially a promise to "hold harmless" — the indemnifying party covers the costs if specified events occur.',
      explanation:
        'An indemnification clause allocates risk between parties. If Party A indemnifies Party B, Party A will pay for losses that Party B suffers due to specified causes (e.g., third-party claims, breaches, negligence). Indemnification can be one-sided (one party indemnifies the other) or mutual (both parties indemnify each other). The scope varies — "broad form" indemnification covers all losses including the indemnified party own negligence, while "limited form" covers only specific enumerated events.',
      relevantLaw:
        'Indemnification principles are rooted in contract law and vary by jurisdiction. In India, Sections 124-125 of the Indian Contract Act, 1872 govern indemnity. In the US, indemnification is governed by state contract law and may be limited by anti-indemnification statutes in some states.',
      jurisdiction: jurisdiction || 'General (varies by jurisdiction)',
      whatThisMeansForYou:
        'If you are asked to indemnify someone in a contract, you are taking on financial responsibility for their potential losses. This can be a significant obligation — always understand the scope, limits, and whether your insurance covers the indemnified risks.',
      potentialIssues:
        'Broad indemnification clauses can expose you to unlimited liability. Some jurisdictions limit or prohibit certain types of indemnification (e.g., indemnifying against your own negligence). Insurance coverage may not align with indemnification obligations.',
      sources: [
        { title: 'Indian Contract Act, 1872, Sections 124-125 (for India)', lastVerified: '2026-08-01' },
      ],
      whenToConsultLawyer:
        'If a contract contains an indemnification clause that you are asked to sign, have a lawyer review the scope and limits. Indemnification can create significant financial exposure.',
      disclaimer: DISCLAIMER_TEXT,
    }),
  },
  {
    keywords: ['civil and criminal', 'civil vs criminal', 'difference between civil and criminal'],
    response: (jurisdiction) => ({
      shortAnswer:
        'Civil law deals with disputes between individuals or organizations about rights, obligations, and remedies (e.g., contracts, property, family matters). Criminal law deals with offenses against the state or society, where the government prosecutes conduct deemed harmful (e.g., theft, assault, fraud).',
      explanation:
        'In civil cases, one party sues another for compensation or specific performance — the burden of proof is typically "balance of probabilities." In criminal cases, the state prosecutes an individual for violating criminal law — the burden of proof is "beyond reasonable doubt." Civil remedies include damages, injunctions, and specific performance. Criminal penalties include imprisonment, fines, probation, and community service. A single act can give rise to both civil and criminal liability (e.g., assault can result in a criminal prosecution and a civil tort claim).',
      relevantLaw:
        'Civil law: governed by civil procedure codes, contract law, tort law, property law, family law (varies by jurisdiction). Criminal law: governed by penal codes and criminal procedure codes (e.g., Indian Penal Code + Code of Criminal Procedure; US federal/state criminal codes).',
      jurisdiction: jurisdiction || 'General (applies across most jurisdictions)',
      whatThisMeansForYou:
        'If someone has wronged you, you may have both civil remedies (suing for compensation) and the option to file a criminal complaint. If you are accused of wrongdoing, you may face both a civil lawsuit and criminal charges for the same conduct.',
      potentialIssues:
        'Civil and criminal cases proceed independently — winning one does not determine the other. Statutes of limitations differ. Criminal cases require higher proof standards, making them harder to win but carrying more severe consequences.',
      sources: [
        { title: 'Indian Penal Code, 1860 (for India)', url: 'https://www.indiacode.nic.in/' },
        { title: 'Code of Civil Procedure, 1908 (for India)' },
      ],
      whenToConsultLawyer:
        'If you are considering legal action, a lawyer can help determine whether your situation involves civil, criminal, or both types of claims. If you are facing charges or a lawsuit, consult a lawyer immediately.',
      disclaimer: DISCLAIMER_TEXT,
    }),
  },
  {
    keywords: ['rent increase', 'can a landlord increase rent', 'rent hike'],
    response: (jurisdiction) => ({
      shortAnswer:
        'Whether a landlord can increase rent without notice depends on the jurisdiction and the terms of the lease agreement. Most jurisdictions require notice before a rent increase, and some regulate the amount and frequency of increases.',
      explanation:
        'Rent increase rules vary: (1) During a fixed-term lease, rent typically cannot be increased unless the lease explicitly allows it. (2) For month-to-month tenancies, most jurisdictions require advance notice (typically 30-90 days). (3) Some jurisdictions have rent control laws that cap increases. (4) Some jurisdictions require rent increases to be "reasonable" or within statutory limits.',
      relevantLaw: getRentIncreaseLaw(jurisdiction),
      jurisdiction: jurisdiction || 'Not specified',
      whatThisMeansForYou:
        jurisdiction
          ? `In ${jurisdiction}, check your lease for rent escalation clauses and the applicable rent control law. If no clause allows an increase during the fixed term, the landlord generally cannot raise rent until the term ends.`
          : 'The rules on rent increases depend entirely on your jurisdiction and lease terms. Some places have rent control, others allow market-rate increases with notice.',
      potentialIssues:
        'Rent control laws vary widely and may not apply to all properties. Some newer buildings or certain types of tenancies may be exempt. Unregulated increases can still be challenged if they are retaliatory or discriminatory.',
      sources: getRentIncreaseSources(jurisdiction),
      whenToConsultLawyer:
        'If your landlord has increased rent without notice or beyond legal limits, or if you face a retaliatory rent increase after exercising your legal rights, consult a tenant rights lawyer.',
      disclaimer: DISCLAIMER_TEXT,
      needsJurisdiction: !jurisdiction,
    }),
  },
];

function getTenantLawByJurisdiction(jurisdiction: string): string {
  const laws: Record<string, string> = {
    India:
      'The Transfer of Property Act, 1882; state-specific Rent Control Acts (e.g., Karnataka Rent Control Act, 1999; Maharashtra Rent Control Act, 1999); Model Tenancy Act, 2021.',
    'United States':
      'State landlord-tenant statutes (vary by state); implied warranty of habitability; federal Fair Housing Act.',
    'United Kingdom':
      'Housing Act 1988; Landlord and Tenant Act 1985; Tenant Fees Act 2019; Homes (Fitness for Human Habitation) Act 2018.',
    Canada: 'Provincial Residential Tenancies Acts (e.g., Ontario Residential Tenancies Act, 2006).',
    Australia: 'State-specific residential tenancy acts (e.g., Residential Tenancies Act 1997 in Victoria).',
  };
  return laws[jurisdiction] || 'Tenant protection laws vary by jurisdiction. Consult local housing authority for applicable laws.';
}

function getTenantSources(jurisdiction: string): LegalSource[] {
  const sources: Record<string, LegalSource[]> = {
    India: [
      { title: 'The Transfer of Property Act, 1882', url: 'https://www.indiacode.nic.in/', lastVerified: '2026-08-01' },
      { title: 'Model Tenancy Act, 2021' },
    ],
    'United States': [{ title: 'U.S. Department of Housing and Urban Development (HUD)', url: 'https://www.hud.gov/' }],
    'United Kingdom': [{ title: 'Housing Act 1988', url: 'https://www.legislation.gov.uk/' }],
  };
  return sources[jurisdiction] || [{ title: 'Local housing authority — consult your jurisdiction statutes' }];
}

function getRentIncreaseLaw(jurisdiction: string): string {
  const laws: Record<string, string> = {
    India:
      'State Rent Control Acts may regulate rent increases. The Model Tenancy Act, 2021 allows rent increases as agreed in the lease, or by mutual agreement every 3 months for periodic tenancies.',
    'United States':
      'State law governs rent increases. Some cities have rent control (e.g., California, New York). Most states require 30-60 days notice for month-to-month tenancies.',
    'United Kingdom':
      'For assured shorthold tenancies, rent can only be increased during a fixed term if the tenancy agreement allows it. For periodic tenancies, Section 13 Housing Act 1988 requires at least one month notice.',
  };
  return laws[jurisdiction] || 'Rent increase regulations vary by jurisdiction. Check your local tenancy law.';
}

function getRentIncreaseSources(jurisdiction: string): LegalSource[] {
  const sources: Record<string, LegalSource[]> = {
    India: [{ title: 'Model Tenancy Act, 2021 (India)' }],
    'United States': [{ title: 'State-specific landlord-tenant statutes' }],
    'United Kingdom': [{ title: 'Housing Act 1988, Section 13', url: 'https://www.legislation.gov.uk/' }],
  };
  return sources[jurisdiction] || [{ title: 'Local tenancy law reference' }];
}

const JURISDICTION_KEYWORDS: Record<Country, string[]> = {
  India: ['india', 'indian', 'ipc', 'indian penal code', 'constitution of india', 'article 21', 'section 420', 'bharatiya', 'nyci', 'rbi', 'supreme court of india'],
  'United States': ['united states', 'us ', 'usa', 'american', 'california', 'new york', 'texas', 'federal', 'us code', 'usc', 'supreme court of the united states'],
  'United Kingdom': ['united kingdom', 'uk ', 'british', 'england', 'wales', 'scotland', 'parliament', 'westminster'],
  Canada: ['canada', 'canadian', 'ontario', 'quebec', 'british columbia', 'toronto'],
  Australia: ['australia', 'australian', 'nsw', 'victoria', 'queensland', 'sydney', 'melbourne'],
  Germany: ['germany', 'german', 'bgb', 'deutschland'],
  France: ['france', 'french', 'code civil', 'paris'],
  Singapore: ['singapore', 'singaporean'],
  UAE: ['uae', 'dubai', 'abu dhabi', 'united arab emirates'],
  Other: [],
};

function detectJurisdiction(question: string): string | null {
  const lower = question.toLowerCase();
  for (const [country, keywords] of Object.entries(JURISDICTION_KEYWORDS)) {
    if (keywords.some((kw) => lower.includes(kw))) {
      return country;
    }
  }
  return null;
}

function findMatch(question: string): { keywords: string[]; response: (jurisdiction: string) => LegalAIResponse } | null {
  const lower = question.toLowerCase();
  for (const entry of KNOWLEDGE_BASE) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      return entry;
    }
  }
  return null;
}

const JURISDICTION_DEPENDENT_KEYWORDS = [
  'tenant rights', 'rent increase', 'landlord', 'eviction', 'rent control',
  'security deposit', 'notice period', 'rent', 'lease', 'employment law',
  'minimum wage', 'family law', 'divorce', 'property law', 'tax',
];

function isJurisdictionDependent(question: string): boolean {
  const lower = question.toLowerCase();
  return JURISDICTION_DEPENDENT_KEYWORDS.some((kw) => lower.includes(kw));
}

export async function askLegalQuestion(
  question: string,
  jurisdiction?: string,
  documentContext?: DocumentAnalysis | null
): Promise<LegalAIResponse> {
  if (!documentContext) {
    const pythonResponse = await askPythonApi(question, jurisdiction);
    if (pythonResponse) return pythonResponse;
  }

  await delay(800 + Math.random() * 700);

  const detectedJurisdiction = jurisdiction || detectJurisdiction(question) || '';
  const match = findMatch(question);

  if (match) {
    const response = match.response(detectedJurisdiction);
    if (response.needsJurisdiction && !detectedJurisdiction) {
      return response;
    }
    return response;
  }

  if (documentContext) {
    return generateDocumentBasedResponse(question, documentContext, detectedJurisdiction);
  }

  if (isJurisdictionDependent(question) && !detectedJurisdiction) {
    return {
      shortAnswer:
        'This question depends on the jurisdiction you are asking about. The answer can differ significantly between India, England & Wales, and individual U.S. states.',
      explanation:
        'Your question involves a legal topic where the rules vary by country, state, or region. To give you a reliable answer, I need to know which jurisdiction you are asking about.',
      relevantLaw: 'The applicable law depends on the jurisdiction you specify.',
      jurisdiction: 'Not specified',
      whatThisMeansForYou:
        'Please select a jurisdiction (country and optionally state/province) so I can provide accurate, jurisdiction-specific information. The answer may be very different depending on where you are.',
      potentialIssues:
        'Providing a general answer without jurisdiction context could be misleading, as laws on this topic can vary dramatically across regions.',
      sources: [],
      whenToConsultLawyer:
        'Since this is a jurisdiction-dependent question, consulting a lawyer in your specific jurisdiction is recommended for reliable guidance.',
      disclaimer: DISCLAIMER_TEXT,
      needsJurisdiction: true,
    };
  }

  return generateGeneralResponse(question, detectedJurisdiction);
}

function generateDocumentBasedResponse(
  question: string,
  docAnalysis: DocumentAnalysis,
  jurisdiction: string
): LegalAIResponse {
  const lower = question.toLowerCase();
  const relevantClauses = docAnalysis.clauses.filter((c) => {
    const clauseText = (c.title + ' ' + c.category + ' ' + c.originalText).toLowerCase();
    return lower.split(' ').some((word) => word.length > 3 && clauseText.includes(word));
  });

  const clause = relevantClauses[0] || docAnalysis.clauses[0];

  if (lower.includes('terminate') || lower.includes('cancel') || lower.includes('end')) {
    const terminationClause = docAnalysis.clauses.find((c) => c.category === 'Termination');
    if (terminationClause) {
      return {
        shortAnswer: `According to your document, ${terminationClause.explanation.toLowerCase()}`,
        explanation: `Based on the uploaded ${docAnalysis.documentType}, the relevant clause states: "${terminationClause.originalText}". This means ${terminationClause.explanation.toLowerCase()}`,
        relevantLaw: `This is based on the document's terms. The applicable law also depends on ${docAnalysis.jurisdiction} law regarding lease terminations.`,
        jurisdiction: docAnalysis.jurisdiction,
        whatThisMeansForYou: terminationClause.whyItMatters,
        potentialIssues:
          'According to applicable law, termination rights may also be governed by local tenancy or contract law, which could provide additional rights or restrictions beyond what the document states.',
        sources: docAnalysis.sources,
        whenToConsultLawyer:
          'If you are considering terminating this agreement, consult a lawyer to understand both the contractual consequences and your statutory rights.',
        disclaimer: DISCLAIMER_TEXT,
      };
    }
  }

  return {
    shortAnswer: `Based on the uploaded ${docAnalysis.documentType}, here is what I found regarding your question.`,
    explanation: clause
      ? `The document contains a relevant clause: "${clause.originalText}". ${clause.explanation}`
      : `I reviewed the uploaded ${docAnalysis.documentType} but could not find a clause directly addressing your question. The document covers topics including: ${docAnalysis.clauses.map((c) => c.title).join(', ')}.`,
    relevantLaw: `According to your document, this is governed by the terms of the ${docAnalysis.documentType}.`,
    jurisdiction: jurisdiction || docAnalysis.jurisdiction,
    whatThisMeansForYou: clause
      ? clause.whyItMatters
      : 'You may want to ask a more specific question about a particular clause or topic in the document.',
    potentialIssues:
      'The document terms may interact with applicable law in ways that change the practical outcome. What the document says and what the law requires can differ.',
    sources: docAnalysis.sources,
    whenToConsultLawyer:
      'For important decisions based on this document, consult a qualified lawyer who can review the full agreement and applicable law.',
    disclaimer: DISCLAIMER_TEXT,
  };
}

function generateGeneralResponse(question: string, jurisdiction: string): LegalAIResponse {
  return {
    shortAnswer:
      'I can provide general legal information on this topic, though I do not have enough verified specific information to give you a detailed jurisdiction-specific answer.',
    explanation: `Your question about "${question}" involves legal concepts that I can explain at a general level. However, the specific rules, sections, and procedures depend on the applicable jurisdiction and may have changed recently. Here is what I can explain based on general legal principles.`,
    relevantLaw: 'The specific applicable law depends on your jurisdiction. Please specify a country for more targeted information.',
    jurisdiction: jurisdiction || 'Not specified',
    whatThisMeansForYou:
      'The legal principles relevant to your question generally involve statutory law, case law, and regulatory frameworks that vary by jurisdiction. For a reliable answer, I recommend specifying your jurisdiction or consulting a legal professional.',
    potentialIssues:
      'I do not have enough verified information to give you a reliable jurisdiction-specific answer. Legal information can change, and without knowing your jurisdiction, any specific answer could be inaccurate.',
    sources: [],
    whenToConsultLawyer:
      'For matters involving significant rights, obligations, or risks, consult a qualified legal professional in your jurisdiction who can provide advice tailored to your specific situation.',
    disclaimer: DISCLAIMER_TEXT,
    needsJurisdiction: !jurisdiction,
  };
}

export async function analyzeDocument(
  fileName: string,
  onProgress?: (stage: string, progress: number) => void
): Promise<DocumentAnalysis> {
  const stages = [
    { name: 'Reading document', duration: 600 },
    { name: 'Understanding structure', duration: 700 },
    { name: 'Identifying important clauses', duration: 800 },
    { name: 'Checking potential concerns', duration: 700 },
    { name: 'Preparing your explanation', duration: 600 },
  ];

  let progress = 0;
  for (const stage of stages) {
    if (onProgress) onProgress(stage.name, progress);
    await delay(stage.duration);
    progress += 20;
  }
  if (onProgress) onProgress('Complete', 100);

  return JSON.parse(JSON.stringify(DEMO_DOCUMENT.analysis!));
}

export async function explainClause(
  clause: Clause,
  jurisdiction?: string
): Promise<{ explanation: string; whoItAffects: string; obligation: string; concern: string; legalContext: string; questionsForLawyer: string[] }> {
  await delay(600);
  return {
    explanation: clause.explanation,
    whoItAffects: 'This clause affects you as the party signing the document. The obligations it creates bind you for the duration of the agreement.',
    obligation: `The clause creates an obligation related to ${clause.category.toLowerCase()}. Specifically, it requires you to comply with the terms described above.`,
    concern: clause.whyItMatters,
    legalContext: `The enforceability and interpretation of this clause may depend on the applicable law in ${jurisdiction || 'your jurisdiction'}. Some clauses may be unenforceable or modified by consumer protection or tenancy laws.`,
    questionsForLawyer: clause.questionsToConsider.concat([
      'Is this clause standard for this type of agreement?',
      'Can this clause be negotiated or removed?',
    ]),
  };
}

export function formatAIResponseAsText(response: LegalAIResponse): string {
  const sections: string[] = [];
  sections.push(`**Short Answer**\n${response.shortAnswer}`);
  sections.push(`**Explanation**\n${response.explanation}`);
  if (response.relevantLaw) sections.push(`**Relevant Law**\n${response.relevantLaw}`);
  sections.push(`**Jurisdiction**\n${response.jurisdiction}`);
  sections.push(`**What This Means For You**\n${response.whatThisMeansForYou}`);
  if (response.potentialIssues) sections.push(`**Potential Issues**\n${response.potentialIssues}`);
  if (response.sources.length > 0) {
    sections.push(`**Sources**\n${response.sources.map((s) => `- ${s.title}${s.lastVerified ? ` (Last verified: ${s.lastVerified})` : ''}`).join('\n')}`);
  }
  if (response.whenToConsultLawyer) sections.push(`**When To Consult A Lawyer**\n${response.whenToConsultLawyer}`);
  return sections.join('\n\n');
}

export function createChatMessageFromResponse(
  response: LegalAIResponse,
  documentId?: string,
  jurisdiction?: string
): ChatMessage {
  return {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    role: 'assistant',
    content: formatAIResponseAsText(response),
    timestamp: new Date().toISOString(),
    documentId,
    jurisdiction: response.jurisdiction,
    sources: response.sources,
    disclaimer: response.disclaimer,
  };
}
