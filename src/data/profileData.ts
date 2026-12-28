export interface ProfileEmploymentEntry {
  id: string;
  employer: string;
  role: string;
  tenure: string;
  location: string;
  uanConfirmed: boolean;
  epfoCodeMasked: string;
}

export interface ProfileSocialAccount {
  platformId: string;
  platformName: string;
  handle: string;
  url: string;
  visibility: 'Public' | 'Locked';
  verifiedAt: string;
}

export interface VerifiedProfileData {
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
  employmentTimeline: ProfileEmploymentEntry[];
  socialAccounts: ProfileSocialAccount[];
}

export const DEFAULT_VERIFIED_PROFILE: VerifiedProfileData = {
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
    question: 'How does SLink stop identity theft and AI impersonation?',
    answer:
      'SLink binds legal government identity (via DigiLocker OTP, Driving License, or travel ID) to an active 3D facial liveness check. This confirms a real, unique human controls the SLink Profile—blocking cloned photos, virtual camera relays, and AI deepfake impersonators.',
  },
  {
    question: 'How does SLink detect fake job profiles and fabricated resumes?',
    answer:
      'With explicit user consent, SLink reads EPFO UAN service history metadata (legal employer entity name, joining date, and exit date) to confirm true tenure continuity. Salary figures and provident fund balances are never read or exposed.',
  },
  {
    question: 'How do engineering teams stop proxy interviews before wasting panel hours?',
    answer:
      'Hiring teams trigger a 45-second Pre-Round Active Liveness Gatekeeper paired with UAN employment verification before technical rounds begin—ensuring the person writing code on the live call is the same verified candidate.',
  },
  {
    question: 'Why can social accounts be marked as Locked on a Verified Profile?',
    answer:
      'Selective Disclosure protects individuals from OSINT scraping, doxxing, and catfishing. Marking a social account as Locked proves to recruiters, peers, or families that you own the handle without publishing the username or URL publicly.',
  },
  {
    question: 'Does SLink store Aadhaar numbers, government ID files, or selfie images?',
    answer:
      'No. SLink executes a Zero-Storage Memory Purge pipeline. Raw ID payloads, EPFO responses, and biometric liveness frames are processed strictly inside volatile enclave memory to generate a signed boolean attestation and purged within 350 ms.',
  },
];
