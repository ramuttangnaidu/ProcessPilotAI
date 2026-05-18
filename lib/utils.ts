import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(date));
}

export function formatRelativeTime(date: string | Date) {
  const now = new Date();
  const then = new Date(date);
  const diffMs = now.getTime() - then.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(date);
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function truncate(str: string, length: number) {
  if (str.length <= length) return str;
  return str.slice(0, length) + '...';
}

export const INDUSTRIES = [
  'Technology',
  'Healthcare',
  'Finance & Banking',
  'Manufacturing',
  'Retail & E-commerce',
  'Education',
  'Legal',
  'Marketing & Advertising',
  'Human Resources',
  'Operations',
  'Customer Service',
  'Supply Chain & Logistics',
  'Real Estate',
  'Hospitality',
  'Non-Profit',
];

export const STATUS_CONFIG = {
  draft: { label: 'Draft', color: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20' },
  active: { label: 'Active', color: 'text-green-400 bg-green-400/10 border-green-400/20' },
  archived: { label: 'Archived', color: 'text-slate-400 bg-slate-400/10 border-slate-400/20' },
} as const;

export const PRIORITY_CONFIG = {
  low: { label: 'Low', color: 'text-blue-400 bg-blue-400/10' },
  medium: { label: 'Medium', color: 'text-yellow-400 bg-yellow-400/10' },
  high: { label: 'High', color: 'text-orange-400 bg-orange-400/10' },
  critical: { label: 'Critical', color: 'text-red-400 bg-red-400/10' },
} as const;
