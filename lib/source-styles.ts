import { Instagram, Linkedin, Youtube, Rss, Megaphone } from 'lucide-react';

export const sourceIcons: Record<string, React.ReactNode> = {
  instagram: <Instagram className="w-4 h-4" />,
  linkedin: <Linkedin className="w-4 h-4" />,
  youtube: <Youtube className="w-4 h-4" />,
  tiktok: <span className="text-xs font-bold">TT</span>,
  rss: <Rss className="w-4 h-4" />,
  'meta-ads': <Megaphone className="w-4 h-4" />,
};

// Cores para Column.tsx (formato bg-gradient-to-r)
export const sourceColors: Record<string, string> = {
  instagram: 'bg-gradient-to-r from-purple-500 to-pink-500',
  linkedin: 'bg-blue-600',
  youtube: 'bg-red-600',
  tiktok: 'bg-black',
  rss: 'bg-orange-500',
  'meta-ads': 'bg-blue-800',
};

// Cores para ColumnV2.tsx (formato gradient-to-br, sem prefixo)
export const sourceColorsV2: Record<string, string> = {
  instagram: 'from-pink-500 to-purple-600',
  linkedin: 'from-blue-600 to-blue-700',
  youtube: 'from-red-600 to-red-700',
  tiktok: 'from-gray-800 to-black',
  rss: 'from-orange-500 to-amber-600',
  'meta-ads': 'from-blue-800 to-indigo-900',
};

export const sourceNames: Record<string, string> = {
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
  youtube: 'YouTube',
  tiktok: 'TikTok',
  rss: 'Blog/RSS',
  'meta-ads': 'Meta Ads',
};
