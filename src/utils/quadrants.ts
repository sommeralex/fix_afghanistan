import type { Actor, ActorCategory, QuadrantMeta } from '@/types/actor';

export interface CategoryStyle {
  id: ActorCategory;
  label: string;
  color: string;
  ringColor: string;
  badgeClass: string;
  dotClass: string;
}

export const CATEGORY_CONFIG: Record<ActorCategory, CategoryStyle> = {
  neighbor: {
    id: 'neighbor',
    label: 'Nachbarn',
    color: '#F59E0B',
    ringColor: 'rgba(245, 158, 11, 0.28)',
    badgeClass: 'border-amber-500/40 bg-amber-500/12 text-amber-300',
    dotClass: 'bg-amber-500',
  },
  power: {
    id: 'power',
    label: 'Großmächte',
    color: '#EF4444',
    ringColor: 'rgba(239, 68, 68, 0.28)',
    badgeClass: 'border-red-500/40 bg-red-500/12 text-red-300',
    dotClass: 'bg-red-500',
  },
  west: {
    id: 'west',
    label: 'Westen',
    color: '#38BDF8',
    ringColor: 'rgba(56, 189, 248, 0.28)',
    badgeClass: 'border-sky-400/40 bg-sky-400/12 text-sky-300',
    dotClass: 'bg-sky-400',
  },
};

export const QUADRANTS: Record<QuadrantMeta['id'], QuadrantMeta> = {
  realpolitik: {
    id: 'realpolitik',
    title: 'Realpolitische Stabilisierung',
    subtitle: 'Handel, Rohstoffe & Korridore ohne Auflagen',
    accentHex: '#EF4444',
    badgeClass: 'border-red-500/35 bg-red-500/10 text-red-300',
  },
  isolation: {
    id: 'isolation',
    title: 'Isolation & Sanktionsdruck',
    subtitle: 'Menschenrechtsfokus mit schwindendem Hebel',
    accentHex: '#38BDF8',
    badgeClass: 'border-sky-400/35 bg-sky-400/10 text-sky-300',
  },
  conflict: {
    id: 'conflict',
    title: 'Konfrontation & Bruch',
    subtitle: 'Sicherheitskonflikt ohne Menschenrechtsagenda',
    accentHex: '#F59E0B',
    badgeClass: 'border-amber-500/35 bg-amber-500/10 text-amber-300',
  },
  marshall: {
    id: 'marshall',
    title: 'Der Marshallplan-Mythos',
    subtitle: 'LEER · 0 Akteure verbinden Integration mit Menschenrechten',
    accentHex: '#34D399',
    badgeClass: 'border-emerald-400/35 bg-emerald-400/10 text-emerald-300',
  },
};

export function getQuadrantForActor(actor: Pick<Actor, 'cooperationScore' | 'humanRightsScore'>): QuadrantMeta {
  const highCoop = actor.cooperationScore >= 5;
  const highRights = actor.humanRightsScore >= 5;

  if (highCoop && highRights) return QUADRANTS.marshall;
  if (highCoop && !highRights) return QUADRANTS.realpolitik;
  if (!highCoop && highRights) return QUADRANTS.isolation;
  return QUADRANTS.conflict;
}
