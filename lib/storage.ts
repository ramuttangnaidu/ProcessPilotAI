import type { SOPContent } from '@/types';

export interface StoredSOP {
  id: string;
  title: string;
  objective: string;
  departments: string[];
  content: SOPContent;
  status: 'draft' | 'active' | 'archived';
  created_at: string;
  updated_at: string;
}

const KEY = 'processpilot_sops';

function isBrowser() {
  return typeof window !== 'undefined';
}

export function getAllSOPs(): StoredSOP[] {
  if (!isBrowser()) return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveSOP(content: SOPContent): StoredSOP {
  const sop: StoredSOP = {
    id: `sop_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    title: content.title,
    objective: content.objective,
    departments: content.departments ?? [],
    content,
    status: 'draft',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  const all = getAllSOPs();
  all.unshift(sop);
  localStorage.setItem(KEY, JSON.stringify(all));
  return sop;
}

export function getSOPById(id: string): StoredSOP | null {
  return getAllSOPs().find(s => s.id === id) ?? null;
}

export function updateSOPStatus(id: string, status: StoredSOP['status']): void {
  const all = getAllSOPs();
  const idx = all.findIndex(s => s.id === id);
  if (idx !== -1) {
    all[idx].status = status;
    all[idx].updated_at = new Date().toISOString();
    localStorage.setItem(KEY, JSON.stringify(all));
  }
}

export function deleteSOP(id: string): void {
  const filtered = getAllSOPs().filter(s => s.id !== id);
  localStorage.setItem(KEY, JSON.stringify(filtered));
}

export function getStats() {
  const sops = getAllSOPs();
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
  return {
    totalSOPs: sops.length,
    activeSOPs: sops.filter(s => s.status === 'active').length,
    drafts: sops.filter(s => s.status === 'draft').length,
    thisMonth: sops.filter(s => s.created_at >= monthStart).length,
  };
}
