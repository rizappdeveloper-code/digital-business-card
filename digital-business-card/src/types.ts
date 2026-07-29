export interface SocialLink {
  id: string;
  title: string;
  url: string;
  iconName: string; // lucide icon identifier
  badge?: string;
  color?: string;
  clicks: number;
}

export interface ProfileData {
  name: string;
  handle: string;
  title: string;
  bio: string;
  location: string;
  avatarUrl: string;
  verified: boolean;
  statusText: string;
  statusEmoji: string;
  email: string;
  phone: string;
  links: SocialLink[];
  theme: string;
}

export type ThemeKey = 'slate' | 'midnight' | 'sunset' | 'emerald' | 'cyber' | 'rose';

export interface ThemeConfig {
  id: ThemeKey;
  name: string;
  bgClass: string;
  cardClass: string;
  textPrimary: string;
  textSecondary: string;
  accentClass: string;
  buttonClass: string;
  borderClass: string;
}
