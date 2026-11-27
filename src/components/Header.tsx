'use client';

import type { FC } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { useI18n } from '@/i18n/I18nProvider';

export const Header: FC = () => {
  const { localize } = useI18n();
  return localize((
    <header className="border-b border-[#232B3A] bg-[#0B0E14]/95">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#232B3A]/80 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-2 w-2 rounded-full bg-red-500" />
            <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-slate-400 uppercase">
              Geopolitik-Dossier · Afghanistan 2021–2026
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[#232B3A] bg-[#111620] px-3 py-1 font-mono text-[11px] text-slate-400">
              Interaktive 4-Quadranten-Analyse · 8 Schlüsselakteure
            </span>
            <LanguageSwitcher />
          </div>
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h1 className="font-serif text-3xl leading-[1.1] font-semibold tracking-tight text-[#F4F1EA] sm:text-4xl lg:text-[2.85rem]">
              Afghanistan &amp; die Nachbarn:{' '}
              <span className="text-slate-300 italic">
                Warum der Marshallplan-Effekt scheiterte
              </span>
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              Während der Westen nach 2021 wegen systematischer{' '}
              <span className="font-medium text-[#F4F1EA]">Gender-Apartheid</span> auf
              Isolation und Sanktionen setzte, stabilisieren Nachbarstaaten und
              Großmächte das Taliban-Regime aus nacktem Eigeninteresse – über Rohstoffe,
              Handelskorridore und Terrorabwehr.
            </p>
          </div>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-[#232B3A] bg-[#111620] px-4 py-3.5">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-2xl font-semibold tracking-tight text-amber-400">
                ~48 %
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                Weltbank <ArrowUpRight className="h-3 w-3" />
              </span>
            </div>
            <p className="mt-1 text-xs font-medium text-[#F4F1EA]">
              Importe über Zentralasien
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Usbekistan &amp; Nachbarstaaten verdrängen Pakistan als Haupttransitachse.
            </p>
          </div>

          <div className="rounded-xl border border-[#232B3A] bg-[#111620] px-4 py-3.5">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-2xl font-semibold tracking-tight text-red-400">
                ~46 %
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[10px] tracking-wider text-slate-500 uppercase">
                Weltbank <ArrowUpRight className="h-3 w-3" />
              </span>
            </div>
            <p className="mt-1 text-xs font-medium text-[#F4F1EA]">
              Importe über den Iran
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Hafen Tschabahar &amp; Bahnlinie Khaf–Herat sichern die Versorgungslinien.
            </p>
          </div>

          <div className="rounded-xl border border-emerald-500/25 bg-[#111620] px-4 py-3.5">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-2xl font-semibold tracking-tight text-emerald-400">
                0 von 8
              </span>
              <span className="font-mono text-[10px] tracking-wider text-emerald-400/80 uppercase">
                Kernbefund
              </span>
            </div>
            <p className="mt-1 text-xs font-medium text-[#F4F1EA]">
              Akteure im Marshallplan-Quadranten
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Kein Staat verknüpft wirtschaftliche Integration wirksam mit Menschenrechten.
            </p>
          </div>
        </div>
      </div>
    </header>
  ));
};
