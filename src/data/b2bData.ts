export type ScreeningStatus = 'Verified' | 'Pending' | 'Risk Flagged';

export interface CandidateScreeningRecord {
  id: string;
  candidateName: string;
  email: string;
  targetRole: string;
  roundLabel: string;
  scheduledAt: string;
  status: ScreeningStatus;
  confidenceScore: number | null;
  livenessStatus: 'Passed (3D)' | 'Awaiting Scan' | 'Biometric Mismatch';
  uanMatch: 'Tenure Confirmed' | 'Pending EPFO' | 'Employer Discrepancy';
  githubOwnership: 'Cryptographic Match' | 'Unclaimed' | 'Domain Mismatch';
  attestationId: string;
  notes: string;
}

export const CANDIDATE_SCREENING_RECORDS: CandidateScreeningRecord[] = [
  {
    id: 'SLK-SCR-9481',
    candidateName: 'Siddharth Nair',
    email: 'siddharth.nair@proton.me',
    targetRole: 'Senior Backend Engineer (Go)',
    roundLabel: 'Technical Round 1 — Live Systems',
    scheduledAt: 'Today, 15:30 IST',
    status: 'Verified',
    confidenceScore: 99.4,
    livenessStatus: 'Passed (3D)',
    uanMatch: 'Tenure Confirmed',
    githubOwnership: 'Cryptographic Match',
    attestationId: 'att_01j9f8k2m7v4x9',
    notes: 'DigiLocker ID, 4.2 yrs EPFO tenure across two fintech employers, and GitHub commit signing verified.',
  },
  {
    id: 'SLK-SCR-9482',
    candidateName: 'Priya Deshmukh',
    email: 'priya.deshmukh@fastmail.com',
    targetRole: 'Staff Frontend Architect',
    roundLabel: 'Architecture Deep Dive',
    scheduledAt: 'Today, 17:00 IST',
    status: 'Verified',
    confidenceScore: 98.9,
    livenessStatus: 'Passed (3D)',
    uanMatch: 'Tenure Confirmed',
    githubOwnership: 'Cryptographic Match',
    attestationId: 'att_01j9f8q5p2n8c3',
    notes: 'Active liveness gatekeeper passed 42 minutes before interview slot. UAN confirms 6 yrs continuous employment.',
  },
  {
    id: 'SLK-SCR-9483',
    candidateName: 'Rohan Kulkarni',
    email: 'rohan.k.eng@gmail.com',
    targetRole: 'DevOps & Kubernetes Lead',
    roundLabel: 'Infrastructure Round',
    scheduledAt: 'Tomorrow, 11:00 IST',
    status: 'Pending',
    confidenceScore: null,
    livenessStatus: 'Awaiting Scan',
    uanMatch: 'Pending EPFO',
    githubOwnership: 'Cryptographic Match',
    attestationId: 'att_pending_9483',
    notes: 'Invitation dispatched. Candidate has linked GitHub; awaiting pre-interview liveness & UAN consent.',
  },
  {
    id: 'SLK-SCR-9484',
    candidateName: 'Vikramaditya Rao',
    email: 'v.rao.consult@outlook.com',
    targetRole: 'Principal ML Systems Engineer',
    roundLabel: 'Technical Round 2 — Coding',
    scheduledAt: 'Today, 14:00 IST',
    status: 'Risk Flagged',
    confidenceScore: 38.2,
    livenessStatus: 'Biometric Mismatch',
    uanMatch: 'Employer Discrepancy',
    githubOwnership: 'Domain Mismatch',
    attestationId: 'att_flag_01j9f7x1',
    notes: 'Pre-round liveness check flagged secondary frame injection; claimed 3-year UAN tenure not present in EPFO ledger.',
  },
  {
    id: 'SLK-SCR-9485',
    candidateName: 'Ananya Iyer',
    email: 'ananya.iyer@hey.com',
    targetRole: 'Product Security Engineer',
    roundLabel: 'Security Review Panel',
    scheduledAt: 'Tomorrow, 14:30 IST',
    status: 'Verified',
    confidenceScore: 99.7,
    livenessStatus: 'Passed (3D)',
    uanMatch: 'Tenure Confirmed',
    githubOwnership: 'Cryptographic Match',
    attestationId: 'att_01j9f9a8t6w1z5',
    notes: 'All 3 trust nodes confirmed. Zero-storage memory purge completed in 310 ms.',
  },
  {
    id: 'SLK-SCR-9486',
    candidateName: 'Kabir Sharma',
    email: 'kabir.sharma.dev@gmail.com',
    targetRole: 'Full-Stack Engineer (TypeScript)',
    roundLabel: 'Hiring Manager Screen',
    scheduledAt: '28 Dec, 16:00 IST',
    status: 'Pending',
    confidenceScore: null,
    livenessStatus: 'Awaiting Scan',
    uanMatch: 'Pending EPFO',
    githubOwnership: 'Unclaimed',
    attestationId: 'att_pending_9486',
    notes: 'Screening link queued for candidate confirmation prior to panel scheduling.',
  },
];

export interface CreditPackOption {
  id: string;
  label: string;
  credits: number;
  pricePerCheckInr: number;
  totalInr: number;
  badge?: string;
}

export const B2B_CREDIT_PACKS: CreditPackOption[] = [
  {
    id: 'pack-25',
    label: 'Seed Team Pack',
    credits: 25,
    pricePerCheckInr: 145,
    totalInr: 3625,
  },
  {
    id: 'pack-100',
    label: 'Growth Hiring Pack',
    credits: 100,
    pricePerCheckInr: 130,
    totalInr: 13000,
    badge: 'Most Popular',
  },
  {
    id: 'pack-500',
    label: 'Scale Engineering Pack',
    credits: 500,
    pricePerCheckInr: 115,
    totalInr: 57500,
  },
  {
    id: 'pack-2000',
    label: 'Enterprise Wallet',
    credits: 2000,
    pricePerCheckInr: 100,
    totalInr: 200000,
    badge: 'Best Rate',
  },
];

export const SCREENING_CURL_SNIPPET = `curl -X POST https://api.slink.in/v1/screenings/invites \\
  -H "Authorization: Bearer slk_live_98a4f2c1e0b74d..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "candidate_name": "Siddharth Nair",
    "candidate_email": "siddharth.nair@proton.me",
    "target_role": "Senior Backend Engineer",
    "checks": ["liveness_3d", "uan_tenure", "github_ownership"],
    "webhook_url": "https://ats.company.in/webhooks/slink"
  }'`;

export const SCREENING_WEBHOOK_SNIPPET = `{
  "event": "screening.attestation.completed",
  "screening_id": "SLK-SCR-9481",
  "attestation_hash": "0x8f4e2a91c7d3b605e114f9a2d88c31b04a7e",
  "status": "VERIFIED",
  "nodes": {
    "identity_liveness": { "verified": true, "confidence": 0.994 },
    "uan_employment": { "verified": true, "tenure_months": 50 },
    "social_ownership": { "verified": true, "platforms": ["github", "x"] }
  },
  "payload_retained_bytes": 0,
  "purged_at": "2026-12-26T14:22:09.310Z"
}`;
