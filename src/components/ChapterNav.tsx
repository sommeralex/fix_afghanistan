'use client';

import { useEffect, useState } from 'react';
import { useI18n } from '@/i18n/I18nProvider';

const CHAPTERS = [
  { id: 'marshallplan', num: '01', label: 'Marshallplan' },
  { id: 'matrix', num: '02', label: 'Matrix' },
  { id: 'korridore', num: '03', label: 'Korridore' },
  { id: 'selbstsabotage', num: '04', label: 'Selbstsabotage' },
  { id: 'frauen', num: '05', label: 'Frauen' },
  { id: 'fact-cards', num: '06', label: 'Fact-Cards' },
  { id: 'ki-loesungen', num: '07', label: 'KI-Lösungen' },
];

export function ChapterNav() {
  const [activeId, setActiveId] = useState<string>('marshallplan');

  useEffect(() => {
    const elements = CHAPTERS.map((ch) => document.getElementById(ch.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return useI18n().localize((
    <nav
      aria-label="Kapitel-Navigation"
      className="sticky top-0 z-40 border-b border-[#232B3A] bg-[#0B0E14]/90 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        <a
          href="#"
          className="flex shrink-0 items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.16em] text-[#F4F1EA] uppercase"
        >
          <span className="h-2 w-2 rounded-full bg-red-500" />
          <span className="hidden sm:inline">Afghanistan Dossier</span>
          <span className="sm:hidden">AFG</span>
        </a>

        <div className="flex items-center gap-1 overflow-x-auto py-0.5 sm:gap-1.5">
          {CHAPTERS.map((chapter) => {
            const isActive = activeId === chapter.id;
            return (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors sm:px-3 ${
                  isActive
                    ? 'border-[#F4F1EA]/50 bg-[#1B2333] text-[#F4F1EA]'
                    : 'border-transparent text-slate-400 hover:border-[#232B3A] hover:text-slate-200'
                }`}
              >
                <span className="font-mono text-[10px] text-slate-500">
                  {chapter.num}
                </span>
                <span>{chapter.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  ));
}
