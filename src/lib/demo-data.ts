import type { LegalDocument, DocumentAnalysis, Conversation, SavedInsight } from '@/types';

export const DEMO_DOCUMENT: LegalDocument = {
  id: 'demo-rental-001',
  userId: 'demo',
  name: 'Residential Lease Agreement (Sample).pdf',
  type: 'Rental Agreement',
  category: 'Rental Agreements',
  jurisdiction: 'India',
  uploadDate: '2026-08-20',
  lastAnalyzed: '2026-08-20',
  attentionLevel: 'high',
  fileSize: '248 KB',
  pageCount: 4,
  isDemo: true,
  analysis: {
    id: 'analysis-001',
    documentId: 'demo-rental-001',
    documentType: 'Residential Lease Agreement',
    jurisdiction: 'India',
    summary:
      'This is a residential lease agreement between a landlord (Mr. Rajesh Sharma) and a tenant (Ms. Priya Patel) for a 2-bedroom apartment in Bangalore, Karnataka. The lease is for a fixed term of 11 months with a monthly rent of ₹35,000 and a security deposit of ₹1,40,000 (equivalent to 4 months rent). The agreement includes an automatic renewal clause, tenant repair responsibilities, a late payment penalty, and an arbitration clause for dispute resolution. Several clauses warrant attention, particularly the broad repair responsibility placed on the tenant and the 60-day notice requirement for non-renewal.',
    attentionLevel: 'high',
    parties: ['Mr. Rajesh Sharma (Landlord)', 'Ms. Priya Patel (Tenant)'],
    importantDates: [
      { label: 'Lease Start Date', date: '2026-09-01', description: 'The lease term begins on this date.' },
      { label: 'Lease End Date', date: '2027-07-31', description: 'The 11-month lease term ends on this date.' },
      { label: 'Non-Renewal Notice Deadline', date: '2027-06-01', description: '60 days before lease end to avoid automatic renewal.' },
    ],
    financialObligations: [
      { label: 'Monthly Rent', amount: '₹35,000', frequency: 'Monthly' },
      { label: 'Security Deposit', amount: '₹1,40,000', frequency: 'One-time' },
      { label: 'Late Payment Penalty', amount: '₹500 per day', frequency: 'Per day after 5-day grace period' },
      { label: 'Maintenance Charges', amount: '₹2,000', frequency: 'Monthly' },
    ],
    clauses: [
      {
        id: 'clause-001',
        title: 'Automatic Renewal Clause',
        category: 'Termination',
        severity: 'high',
        page: 2,
        originalText:
          'This agreement shall automatically renew for an additional 12-month period upon the expiration of the initial term, unless either party provides written notice of intention not to renew at least 60 days before the expiration date.',
        explanation:
          'This means the lease will automatically extend for another 12 months unless either you or the landlord sends a written notice at least 60 days before the current lease ends. If you want to move out, you must proactively notify the landlord in writing before the deadline.',
        whyItMatters:
          'You could unintentionally remain bound by the lease for an additional 12 months if you miss the 60-day notice deadline. This could also mean you remain responsible for rent and other obligations during the renewal period.',
        questionsToConsider: [
          'Can I terminate this agreement early?',
          'What happens if I forget to give the 60-day notice?',
          'Can the landlord also be bound by this automatic renewal?',
        ],
        highlightColor: 'rgba(244, 63, 94, 0.15)',
      },
      {
        id: 'clause-002',
        title: 'Tenant Repair Responsibility',
        category: 'Liability',
        severity: 'high',
        page: 3,
        originalText:
          'The Tenant shall be responsible for all repairs and maintenance of the premises, including but not limited to plumbing, electrical, and structural repairs, and shall bear all costs associated therewith during the term of the lease.',
        explanation:
          'This clause places the entire burden of repairs on you as the tenant — including major structural, plumbing, and electrical repairs that would normally be the landlord responsibility under many tenancy laws.',
        whyItMatters:
          'This is unusually broad. In many jurisdictions, landlords are responsible for structural and major repairs, while tenants handle minor maintenance. This clause could result in significant unexpected expenses for you.',
        questionsToConsider: [
          'Is this clause legally enforceable in my jurisdiction?',
          'What repairs am I typically responsible for as a tenant?',
          'Can I negotiate a cap on repair costs?',
        ],
        highlightColor: 'rgba(249, 115, 22, 0.15)',
      },
      {
        id: 'clause-003',
        title: 'Late Payment Penalty',
        category: 'Financial Risk',
        severity: 'moderate',
        page: 2,
        originalText:
          'If the Tenant fails to pay rent within 5 days of the due date, a late fee of ₹500 per day shall be charged until the rent is paid in full. If rent remains unpaid for more than 15 days, the Landlord may terminate the agreement.',
        explanation:
          'If your rent is more than 5 days late, you will be charged ₹500 for each additional day until full payment. After 15 days of non-payment, the landlord can terminate the lease.',
        whyItMatters:
          'The daily late fee of ₹500 can add up quickly. Over a month, this could total ₹15,000 in penalties alone. Additionally, the 15-day termination window is relatively short and gives little time to resolve payment issues.',
        questionsToConsider: [
          'Is this late fee reasonable compared to market standards?',
          'Are there legal caps on late fees in my jurisdiction?',
          'What grace period do I have before the fee starts?',
        ],
        highlightColor: 'rgba(245, 158, 11, 0.15)',
      },
      {
        id: 'clause-004',
        title: 'Security Deposit Terms',
        category: 'Financial Risk',
        severity: 'moderate',
        page: 1,
        originalText:
          'The Tenant shall pay a security deposit of ₹1,40,000 equivalent to 4 months rent. The deposit shall be refunded within 30 days of the termination of this agreement, subject to deductions for any damages or unpaid dues.',
        explanation:
          'You are required to pay a deposit equal to 4 months of rent. The landlord must refund it within 30 days after the lease ends, but can deduct amounts for damages or unpaid rent/fees.',
        whyItMatters:
          'A 4-month deposit is substantial. Some jurisdictions cap security deposits at lower amounts (e.g., 2 months). The 30-day refund period is standard, but ensure the clause clearly defines what constitutes "damages" to avoid disputes.',
        questionsToConsider: [
          'Is a 4-month security deposit legal in my jurisdiction?',
          'What documentation should I keep for the property condition?',
          'How can I ensure fair deductions from the deposit?',
        ],
        highlightColor: 'rgba(245, 158, 11, 0.15)',
      },
      {
        id: 'clause-005',
        title: 'Arbitration Clause',
        category: 'Dispute Resolution',
        severity: 'moderate',
        page: 4,
        originalText:
          'Any dispute arising out of or relating to this agreement shall be resolved through binding arbitration in Bangalore, Karnataka, in accordance with the Arbitration and Conciliation Act, 1996. The arbitrator shall be appointed by the Landlord.',
        explanation:
          'If any dispute arises about this lease, it must be resolved through private arbitration in Bangalore rather than through the regular court system. The arbitrator is appointed by the landlord.',
        whyItMatters:
          'Arbitration can be faster than court proceedings, but the landlord appointing the arbitrator creates a potential bias concern. You also waive your right to go to court and appeal may be limited.',
        questionsToConsider: [
          'Can the arbitrator appointment be mutual instead of landlord-only?',
          'What are the costs of arbitration compared to court?',
          'Can I opt for mediation first before arbitration?',
        ],
        highlightColor: 'rgba(20, 184, 166, 0.15)',
      },
      {
        id: 'clause-006',
        title: 'Data Collection Clause',
        category: 'Privacy',
        severity: 'low',
        page: 4,
        originalText:
          'The Landlord may collect and store personal information of the Tenant including but not limited to identity documents, contact details, and financial information for the purposes of this agreement and future reference.',
        explanation:
          'The landlord can collect and store your personal information — including ID documents, contact details, and financial data — for this lease and for "future reference."',
        whyItMatters:
          'The phrase "future reference" is vague and could allow indefinite storage of your personal data. Under data protection laws, personal data should be collected for specific purposes and not retained longer than necessary.',
        questionsToConsider: [
          'How long will my personal data be retained?',
          'What data protection rights do I have?',
          'Can I request deletion of my data after the lease ends?',
        ],
        highlightColor: 'rgba(139, 92, 246, 0.15)',
      },
      {
        id: 'clause-007',
        title: 'Restriction on Subletting',
        category: 'Restrictions',
        severity: 'low',
        page: 3,
        originalText:
          'The Tenant shall not sublet, assign, or transfer the premises or any part thereof without the prior written consent of the Landlord, which consent may be withheld at the sole discretion of the Landlord.',
        explanation:
          'You cannot sublet or transfer the apartment to anyone else without the landlord written permission, and the landlord can refuse without giving any reason.',
        whyItMatters:
          'This is a common clause, but the "sole discretion" wording gives the landlord complete control. If your circumstances change and you need to sublet, you have no recourse if the landlord refuses.',
        questionsToConsider: [
          'Can I negotiate for reasonable consent rather than sole discretion?',
          'What happens if I need to relocate before the lease ends?',
          'Are there exceptions for family members?',
        ],
        highlightColor: 'rgba(14, 165, 233, 0.15)',
      },
    ],
    sources: [
      {
        title: 'The Transfer of Property Act, 1882 (India)',
        url: 'https://www.indiacode.nic.in/',
        lastVerified: '2026-08-20',
      },
      {
        title: 'Karnataka Rent Control Act, 1999',
        lastVerified: '2026-08-20',
      },
      {
        title: 'Arbitration and Conciliation Act, 1996 (India)',
        url: 'https://www.indiacode.nic.in/',
        lastVerified: '2026-08-20',
      },
    ],
    disclaimer:
      'This analysis is AI-generated and provided for informational purposes only. It does not constitute legal advice or establish an attorney-client relationship. The attention level is an AI-generated prioritization, not a legal determination. Consult a qualified legal professional for important legal decisions.',
    createdAt: '2026-08-20T10:00:00Z',
  },
};

export const DEMO_DOCUMENT_TEXT_PAGES: string[][] = [
  [
    'RESIDENTIAL LEASE AGREEMENT',
    '',
    'This Residential Lease Agreement ("Agreement") is made and executed on this 25th day of August, 2026 at Bangalore, Karnataka.',
    '',
    'BY AND BETWEEN',
    '',
    'Mr. Rajesh Sharma, son of Mr. K. Sharma, residing at No. 45, Jayanagar 4th Block, Bangalore - 560011, hereinafter referred to as the "Landlord" (which expression shall, unless repugnant to the context, mean and include his heirs, legal representatives, executors, and assigns) of the ONE PART;',
    '',
    'AND',
    '',
    'Ms. Priya Patel, daughter of Mr. D. Patel, residing at No. 12, Indiranagar 2nd Stage, Bangalore - 560038, hereinafter referred to as the "Tenant" (which expression shall, unless repugnant to the context, mean and include her heirs, legal representatives, executors, and assigns) of the OTHER PART.',
    '',
    'WHEREAS the Landlord is the absolute owner of the premises situated at Flat No. 302, "Green Meadows Apartments", Koramangala 5th Block, Bangalore - 560095, hereinafter referred to as the "Premises".',
    '',
    'NOW THEREFORE, in consideration of the mutual covenants and promises contained herein, the parties agree as follows:',
    '',
    '1. TERM',
    'The lease term shall be for a period of 11 (eleven) months commencing from September 1, 2026 and ending on July 31, 2027.',
    '',
    '2. RENT',
    'The Tenant shall pay a monthly rent of ₹35,000 (Rupees Thirty-Five Thousand Only) payable in advance on or before the 5th day of each calendar month.',
    '',
    '3. SECURITY DEPOSIT',
    'The Tenant shall pay a security deposit of ₹1,40,000 equivalent to 4 months rent. The deposit shall be refunded within 30 days of the termination of this agreement, subject to deductions for any damages or unpaid dues.',
  ],
  [
    '4. LATE PAYMENT PENALTY',
    'If the Tenant fails to pay rent within 5 days of the due date, a late fee of ₹500 per day shall be charged until the rent is paid in full. If rent remains unpaid for more than 15 days, the Landlord may terminate the agreement.',
    '',
    '5. MAINTENANCE CHARGES',
    'The Tenant shall pay a monthly maintenance charge of ₹2,000 to the Landlord in addition to the monthly rent.',
    '',
    '6. RENEWAL',
    'This agreement shall automatically renew for an additional 12-month period upon the expiration of the initial term, unless either party provides written notice of intention not to renew at least 60 days before the expiration date.',
    '',
    '7. USE OF PREMISES',
    'The Premises shall be used solely for residential purposes. The Tenant shall not use the Premises for any commercial, professional, or illegal activities.',
    '',
    '8. UTILITIES',
    'The Tenant shall be responsible for payment of all utility bills including electricity, water, gas, internet, and any other charges during the term of the lease.',
  ],
  [
    '9. REPAIRS AND MAINTENANCE',
    'The Tenant shall be responsible for all repairs and maintenance of the premises, including but not limited to plumbing, electrical, and structural repairs, and shall bear all costs associated therewith during the term of the lease.',
    '',
    '10. ALTERATIONS',
    'The Tenant shall not make any structural alterations or additions to the Premises without the prior written consent of the Landlord.',
    '',
    '11. SUBLETTING',
    'The Tenant shall not sublet, assign, or transfer the premises or any part thereof without the prior written consent of the Landlord, which consent may be withheld at the sole discretion of the Landlord.',
    '',
    '12. INSPECTION',
    'The Landlord reserves the right to inspect the Premises with 24 hours prior notice to the Tenant.',
    '',
    '13. PETS',
    'The Tenant shall not keep any pets on the Premises without the prior written consent of the Landlord.',
  ],
  [
    '14. TERMINATION',
    'Either party may terminate this agreement before the expiry of the term by giving 2 months written notice. In case of early termination by the Tenant, the security deposit shall be forfeited by 50%.',
    '',
    '15. DATA COLLECTION',
    'The Landlord may collect and store personal information of the Tenant including but not limited to identity documents, contact details, and financial information for the purposes of this agreement and future reference.',
    '',
    '16. DISPUTE RESOLUTION',
    'Any dispute arising out of or relating to this agreement shall be resolved through binding arbitration in Bangalore, Karnataka, in accordance with the Arbitration and Conciliation Act, 1996. The arbitrator shall be appointed by the Landlord.',
    '',
    '17. GOVERNING LAW',
    'This agreement shall be governed by the laws of India and subject to the jurisdiction of courts in Bangalore, Karnataka.',
    '',
    'IN WITNESS WHEREOF, the parties have executed this agreement on the date first above written.',
    '',
    'LANDLORD: ____________________',
    '',
    'TENANT: ____________________',
    '',
    'WITNESS 1: ____________________',
    '',
    'WITNESS 2: ____________________',
  ],
];

export const DEMO_CONVERSATIONS: Conversation[] = [
  {
    id: 'conv-001',
    userId: 'demo',
    title: 'Tenant rights in India',
    createdAt: '2026-08-22T14:30:00Z',
    updatedAt: '2026-08-22T14:45:00Z',
    jurisdiction: 'India',
    messages: [
      {
        id: 'msg-001',
        role: 'user',
        content: 'What are the basic tenant rights in India?',
        timestamp: '2026-08-22T14:30:00Z',
        jurisdiction: 'India',
      },
      {
        id: 'msg-002',
        role: 'assistant',
        content:
          'Tenant rights in India are governed by a combination of the Transfer of Property Act, 1882 and state-specific rent control acts. Key rights include protection against arbitrary eviction, the right to a habitable living condition, and regulation of security deposit amounts (which vary by state).',
        timestamp: '2026-08-22T14:30:30Z',
        jurisdiction: 'India',
        sources: [{ title: 'The Transfer of Property Act, 1882', lastVerified: '2026-08-22' }],
      },
    ],
  },
  {
    id: 'conv-002',
    userId: 'demo',
    title: 'GDPR personal data definition',
    createdAt: '2026-08-23T09:15:00Z',
    updatedAt: '2026-08-23T09:20:00Z',
    jurisdiction: 'European Union',
    messages: [
      {
        id: 'msg-003',
        role: 'user',
        content: 'What does GDPR say about personal data?',
        timestamp: '2026-08-23T09:15:00Z',
        jurisdiction: 'European Union',
      },
      {
        id: 'msg-004',
        role: 'assistant',
        content:
          'Under the GDPR (General Data Protection Regulation), personal data is defined as any information relating to an identified or identifiable natural person. This includes names, identification numbers, location data, online identifiers, and factors specific to the physical, physiological, genetic, mental, economic, cultural, or social identity of that person.',
        timestamp: '2026-08-23T09:15:30Z',
        jurisdiction: 'European Union',
        sources: [{ title: 'GDPR, Article 4(1)', url: 'https://gdpr-info.eu/art-4-gdpr/', lastVerified: '2026-08-23' }],
      },
    ],
  },
];

export const DEMO_INSIGHTS: SavedInsight[] = [
  {
    id: 'insight-001',
    userId: 'demo',
    question: 'Is a 4-month security deposit legal in Karnataka?',
    answer:
      'Under the Karnataka Rent Control Act, 1999, there is no specific statutory cap on the security deposit amount for residential tenancies. However, the Model Tenancy Act, 2021 (not yet adopted by Karnataka) recommends a maximum of 2 months rent. In practice, 2-3 months is common in Bangalore, making a 4-month deposit on the higher side.',
    jurisdiction: 'India',
    date: '2026-08-21',
    documentName: 'Residential Lease Agreement (Sample).pdf',
    sources: [{ title: 'Karnataka Rent Control Act, 1999' }, { title: 'Model Tenancy Act, 2021' }],
  },
  {
    id: 'insight-002',
    userId: 'demo',
    question: 'What does indemnification mean in a contract?',
    answer:
      'Indemnification is a contractual obligation where one party agrees to compensate the other party for certain damages, losses, or liabilities. It is essentially a promise to "hold harmless" — meaning the indemnifying party will cover costs if specified events occur.',
    jurisdiction: 'General',
    date: '2026-08-19',
  },
];

export const DEMO_DOCUMENTS: LegalDocument[] = [DEMO_DOCUMENT];

export const DEMO_CHAT_HISTORY: Conversation[] = DEMO_CONVERSATIONS;

export const DEMO_SAVED_INSIGHTS: SavedInsight[] = DEMO_INSIGHTS;
