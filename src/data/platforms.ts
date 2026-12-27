export type PlatformCategory =
  | 'Social & Messaging'
  | 'Tech & Developer'
  | 'Creator & Portfolio';

export interface SocialPlatform {
  id: string;
  name: string;
  category: PlatformCategory;
  domainPrefix: string;
  inputHint: string;
  accentHex: string;
}

export const SOCIAL_PLATFORMS: SocialPlatform[] = [
  // Social & Messaging (10)
  {
    id: 'instagram',
    name: 'Instagram',
    category: 'Social & Messaging',
    domainPrefix: 'instagram.com/',
    inputHint: '@name_surname',
    accentHex: '#E1306C',
  },
  {
    id: 'x',
    name: 'X (Twitter)',
    category: 'Social & Messaging',
    domainPrefix: 'x.com/',
    inputHint: '@name_surname',
    accentHex: '#0F172A',
  },
  {
    id: 'snapchat',
    name: 'Snapchat',
    category: 'Social & Messaging',
    domainPrefix: 'snapchat.com/add/',
    inputHint: 'name_surname',
    accentHex: '#CA8A04',
  },
  {
    id: 'discord',
    name: 'Discord',
    category: 'Social & Messaging',
    domainPrefix: 'discord.com/users/',
    inputHint: 'name_surname',
    accentHex: '#5865F2',
  },
  {
    id: 'reddit',
    name: 'Reddit',
    category: 'Social & Messaging',
    domainPrefix: 'reddit.com/u/',
    inputHint: 'u/name_surname',
    accentHex: '#FF4500',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    category: 'Social & Messaging',
    domainPrefix: 'facebook.com/',
    inputHint: 'name_surname',
    accentHex: '#1877F2',
  },
  {
    id: 'threads',
    name: 'Threads',
    category: 'Social & Messaging',
    domainPrefix: 'threads.net/@',
    inputHint: 'name_surname',
    accentHex: '#0F172A',
  },
  {
    id: 'telegram',
    name: 'Telegram',
    category: 'Social & Messaging',
    domainPrefix: 't.me/',
    inputHint: 'name_surname',
    accentHex: '#0284C7',
  },
  {
    id: 'whatsapp-business',
    name: 'WhatsApp Business',
    category: 'Social & Messaging',
    domainPrefix: 'wa.me/',
    inputHint: '+91 98XXX XXXXX',
    accentHex: '#059669',
  },
  {
    id: 'signal',
    name: 'Signal',
    category: 'Social & Messaging',
    domainPrefix: 'signal.me/#p/',
    inputHint: 'name_surname',
    accentHex: '#1D4ED8',
  },

  // Tech & Developer (7)
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tech & Developer',
    domainPrefix: 'github.com/',
    inputHint: 'name_surname',
    accentHex: '#0F172A',
  },
  {
    id: 'gitlab',
    name: 'GitLab',
    category: 'Tech & Developer',
    domainPrefix: 'gitlab.com/',
    inputHint: 'name_surname',
    accentHex: '#EA580C',
  },
  {
    id: 'stackoverflow',
    name: 'Stack Overflow',
    category: 'Tech & Developer',
    domainPrefix: 'stackoverflow.com/users/',
    inputHint: '4829104/name_surname',
    accentHex: '#D97706',
  },
  {
    id: 'kaggle',
    name: 'Kaggle',
    category: 'Tech & Developer',
    domainPrefix: 'kaggle.com/',
    inputHint: 'name_surname',
    accentHex: '#0284C7',
  },
  {
    id: 'huggingface',
    name: 'Hugging Face',
    category: 'Tech & Developer',
    domainPrefix: 'huggingface.co/',
    inputHint: 'name_surname',
    accentHex: '#CA8A04',
  },
  {
    id: 'peerlist',
    name: 'Peerlist',
    category: 'Tech & Developer',
    domainPrefix: 'peerlist.io/',
    inputHint: 'name_surname',
    accentHex: '#059669',
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    category: 'Tech & Developer',
    domainPrefix: 'leetcode.com/u/',
    inputHint: 'name_surname',
    accentHex: '#D97706',
  },

  // Creator & Portfolio (8)
  {
    id: 'youtube',
    name: 'YouTube',
    category: 'Creator & Portfolio',
    domainPrefix: 'youtube.com/@',
    inputHint: 'name_surname',
    accentHex: '#DC2626',
  },
  {
    id: 'twitch',
    name: 'Twitch',
    category: 'Creator & Portfolio',
    domainPrefix: 'twitch.tv/',
    inputHint: 'name_surname',
    accentHex: '#7C3AED',
  },
  {
    id: 'behance',
    name: 'Behance',
    category: 'Creator & Portfolio',
    domainPrefix: 'behance.net/',
    inputHint: 'name_surname',
    accentHex: '#1D4ED8',
  },
  {
    id: 'dribbble',
    name: 'Dribbble',
    category: 'Creator & Portfolio',
    domainPrefix: 'dribbble.com/',
    inputHint: 'name_surname',
    accentHex: '#DB2777',
  },
  {
    id: 'medium',
    name: 'Medium',
    category: 'Creator & Portfolio',
    domainPrefix: 'medium.com/@',
    inputHint: 'name_surname',
    accentHex: '#0F172A',
  },
  {
    id: 'substack',
    name: 'Substack',
    category: 'Creator & Portfolio',
    domainPrefix: 'substack.com/@',
    inputHint: 'distributedsystems',
    accentHex: '#EA580C',
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    category: 'Creator & Portfolio',
    domainPrefix: 'pinterest.com/',
    inputHint: 'name_surname',
    accentHex: '#DC2626',
  },
  {
    id: 'website',
    name: 'Personal Website',
    category: 'Creator & Portfolio',
    domainPrefix: 'https://',
    inputHint: 'name_surname.in',
    accentHex: '#059669',
  },
];

export const PLATFORM_CATEGORIES: Array<'All' | PlatformCategory> = [
  'All',
  'Social & Messaging',
  'Tech & Developer',
  'Creator & Portfolio',
];

export function formatPlatformHandle(platform: SocialPlatform, rawInput: string): string {
  const cleaned = rawInput.trim();
  if (!cleaned) return `https://${platform.domainPrefix}${platform.inputHint.replace(/^@/, '')}`;

  if (cleaned.startsWith('http://') || cleaned.startsWith('https://')) {
    return cleaned;
  }

  const normalized = cleaned.replace(/^@+/, '');
  if (platform.id === 'website') {
    return `https://${normalized}`;
  }
  return `https://${platform.domainPrefix}${normalized}`;
}
