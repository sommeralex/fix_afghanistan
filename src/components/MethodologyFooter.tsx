'use client';

import type { FC } from 'react';
import { useI18n } from '@/i18n/I18nProvider';

const ROADMAP_MODULES = [
  { id: '01', href: '#marshallplan', title: 'Scrollytelling-Intro: Der Marshallplan-Mythos', status: 'Fakten' },
  { id: '02', href: '#matrix', title: 'Interaktive 4-Quadranten-Matrix (2021 → 2026)', status: 'Fakten' },
  { id: '03', href: '#korridore', title: '„Follow the Money“: Handelskorridore', status: 'Fakten' },
  { id: '04', href: '#selbstsabotage', title: 'Mangel vs. ideologische Selbstsabotage', status: 'Fakten' },
  { id: '05', href: '#frauen', title: 'Frauen & Mütter: Zwang, Überleben & Widerstand', status: 'Fakten' },
  { id: '06', href: '#fact-cards', title: 'Shareable Fact-Cards (1:1 / 9:16 PNG)', status: 'Export' },
  { id: '07', href: '#ki-loesungen', title: 'KI-Perspektiven & Benchmark-Prompt', status: 'KI-Labor' },
];

export const MethodologyFooter: FC = () => {
  return useI18n().localize((
    <footer className="mt-12 border-t border-[#232B3A] pt-8 pb-12">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h3 className="font-mono text-[11px] font-medium tracking-[0.16em] text-slate-400 uppercase">
            Methodik, Faktenbasis &amp; KI-Trennung
          </h3>
          <p className="mt-2.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
            Die Kapitel <strong className="text-slate-200">01–06</strong> stützen sich
            auf verifizierbare Berichte von Weltbank, SIGAR, UNDP, UNICEF, UN Women,
            UNHCR und International Crisis Group (Stand 2021 vs. 2026). Kapitel{' '}
            <strong className="text-sky-300">07 (KI-Lösungen)</strong> ist davon
            strikt getrennt und weist Empfehlungen einzelner KI-Modelle samt
            identischem Benchmark-Prompt explizit aus.
          </p>
        </div>

        <div className="lg:col-span-5">
          <h3 className="font-mono text-[11px] font-medium tracking-[0.16em] text-slate-400 uppercase">
            Story-Kapitel
          </h3>
          <ul className="mt-2.5 space-y-2">
            {ROADMAP_MODULES.map((mod) => (
              <li key={mod.id}>
                <a
                  href={mod.href}
                  className="flex items-center justify-between rounded-lg border border-[#232B3A] bg-[#111620] px-3 py-2 text-xs transition hover:border-slate-500"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[11px] text-slate-500">
                      {mod.id}
                    </span>
                    <span className="font-medium text-[#F4F1EA]">
                      {mod.title}
                    </span>
                  </div>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                      mod.status === 'KI-Labor'
                        ? 'bg-sky-500/15 text-sky-300'
                        : 'bg-emerald-500/15 text-emerald-300'
                    }`}
                  >
                    {mod.status}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  ));
};
