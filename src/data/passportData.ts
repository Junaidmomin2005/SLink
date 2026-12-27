export interface PassportEmploymentEntry {
  id: string;
  employer: string;
  role: string;
  tenure: string;
  location: string;
  uanConfirmed: boolean;
  epfoCodeMasked: string;
}

export interface PassportSocialAccount {
  platformId: string;
  platformName: string;
  handle: string;
  url: string;
  visibility: 'Public' | 'Locked';
  verifiedAt: string;
}

export interface TrustPassportProfile {
  handle: string;
  fullName: string;
  headline: string;
  location: string;
  attestationId: string;
  cryptographicHash: string;
  lastVerified: string;
  trustScore: number;
  nodes: {
    identity: { verified: boolean; method: string; verifiedDate: string };
    professional: { verified: boolean; method: string; totalTenure: string };
    social: { verified: boolean; linkedCount: number; publicCount: number; lockedCount: number };
  };
  employmentTimeline: PassportEmploymentEntry[];
  socialAccounts: PassportSocialAccount[];
}

export const DEFAULT_PASSPORT: TrustPassportProfile = {
  handle: 'name_surname',
  fullName: 'Name Surname',
  headline: 'Staff Distributed Systems Engineer · Payment Ledger Infrastructure',
  location: 'Bengaluru, India',
  attestationId: 'SLK-ATT-9921-IND',
  cryptographicHash: 'sha256:4f9e2c8a71b0d43e92a1f88c5e3109d7b64a2e1f',
  lastVerified: '26 Dec 2026 · 14:18 IST',
  trustScore: 98,
  nodes: {
    identity: {
      verified: false,
      method: 'DigiLocker Government ID + Active 3D Liveness',
      verifiedDate: 'Verification Pending',
    },
    professional: {
      verified: false,
      method: 'EPFO UAN Read-Only Tenure Audit',
      totalTenure: '6 yrs 4 mos · Verification Pending',
    },
    social: {
      verified: false,
      linkedCount: 7,
      publicCount: 4,
      lockedCount: 3,
    },
  },
  employmentTimeline: [
    {
      id: 'emp-1',
      employer: 'Razorpay Software Pvt. Ltd.',
      role: 'Staff Systems Engineer — Core Payments',
      tenure: 'Mar 2023 — Present (3 yrs 9 mos)',
      location: 'Bengaluru',
      uanConfirmed: true,
      epfoCodeMasked: 'BG/BNG/0048192/•••',
    },
    {
      id: 'emp-2',
      employer: 'Setu (Pine Labs API Infrastructure)',
      role: 'Senior Backend Engineer',
      tenure: 'Aug 2020 — Feb 2023 (2 yrs 7 mos)',
      location: 'Bengaluru',
      uanConfirmed: true,
      epfoCodeMasked: 'BG/BNG/0091420/•••',
    },
  ],
  socialAccounts: [
    {
      platformId: 'github',
      platformName: 'GitHub',
      handle: 'name_surname',
      url: 'https://github.com/name_surname',
      visibility: 'Public',
      verifiedAt: '26 Dec 2026',
    },
    {
      platformId: 'x',
      platformName: 'X (Twitter)',
      handle: '@name_surname',
      url: 'https://x.com/name_surname',
      visibility: 'Public',
      verifiedAt: '26 Dec 2026',
    },
    {
      platformId: 'peerlist',
      platformName: 'Peerlist',
      handle: 'name_surname',
      url: 'https://peerlist.io/name_surname',
      visibility: 'Public',
      verifiedAt: '25 Dec 2026',
    },
    {
      platformId: 'substack',
      platformName: 'Substack',
      handle: 'distributedsystems',
      url: 'https://substack.com/@distributedsystems',
      visibility: 'Public',
      verifiedAt: '24 Dec 2026',
    },
    {
      platformId: 'instagram',
      platformName: 'Instagram',
      handle: 'Protected Handle',
      url: '',
      visibility: 'Locked',
      verifiedAt: '26 Dec 2026',
    },
    {
      platformId: 'telegram',
      platformName: 'Telegram',
      handle: 'Protected Handle',
      url: '',
      visibility: 'Locked',
      verifiedAt: '26 Dec 2026',
    },
    {
      platformId: 'discord',
      platformName: 'Discord',
      handle: 'Protected Handle',
      url: '',
      visibility: 'Locked',
      verifiedAt: '26 Dec 2026',
    },
  ],
};

export interface FaqEntry {
  question: string;
  answer: string;
}

export const HOME_FAQS: FaqEntry[] = [
  {
    question: 'Does SLink store Aadhaar numbers, PAN cards, or selfie images?',
    answer:
      'No. SLink runs a Zero-Storage Memory Purge pipeline. Government ID payloads, EPFO read-only responses, and 3D liveness frames are processed strictly inside volatile memory enclaves to compute a cryptographic boolean attestation and immediately purged before disk persistence.',
  },
  {
    question: 'How does UAN / EPFO verification work without exposing salary figures?',
    answer:
      'With explicit user consent, SLink reads only service history metadata (employer legal entity name, date of joining, and date of exit) to confirm tenure continuity. Salary, PF balance, and personal nominee details are never requested or surfaced.',
  },
  {
    question: 'Why can social accounts be marked as Locked on a Trust Passport?',
    answer:
      'Selective Disclosure protects individuals from OSINT scraping and unsolicited outreach. A Locked social account proves to recruiters or families that you legitimately own the handle without publishing the username or URL publicly.',
  },
  {
    question: 'How do engineering teams stop proxy interviews with SLink?',
    answer:
      'CTOs and talent teams trigger a 45-second Pre-Round Active Liveness Gatekeeper paired with UAN employment verification prior to live technical interviews, ensuring the person writing code on the call matches the verified candidate.',
  },
  {
    question: 'How do marriage bureaus use SLink Trust Certificates?',
    answer:
      'Matchmaking bureaus issue candidate verification links that bundle Government ID match, EPFO-backed employer & tenure confirmation, and authentic social footprint checks into a single tamper-evident PDF & QR certificate.',
  },
];
