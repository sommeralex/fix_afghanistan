'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, CloudRain, HeartPulse, Scale } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';

type CauseFilter = 'all' | 'exogenous' | 'self-inflicted';

interface CauseItem {
  id: string;
  type: 'exogenous' | 'self-inflicted';
  title: string;
  metric: string;
  description: string;
  source: string;
}

const CAUSES: CauseItem[] = [
  {
    id: 'work-ban',
    type: 'self-inflicted',
    title: 'Arbeitsverbot für Frauen',
    metric: '−1,0 Mrd. $ / Jahr (~5 % BIP)',
    description:
      'Der Ausschluss von Frauen aus Verwaltung, NGOs und großen Teilen der Wirtschaft verursacht laut UNDP jedes Jahr einen unmittelbaren BIP-Verlust von bis zu einer Milliarde US-Dollar. Über 40 % der von Frauen geführten Unternehmen mussten schließen.',
    source: 'UNDP / UN',
  },
  {
    id: 'education-ban',
    type: 'self-inflicted',
    title: 'Bildungsverbot (Schulen & Unis)',
    metric: '>1,4 Mrd. $ / Jahr Langfristverlust',
    description:
      'Die Weltbank beziffert die kombinierten Kosten von Arbeits- und Bildungsverboten auf über 1,4 Mrd. USD pro Jahr. UNESCO warnt vor einem dauerhaften Humankapital-Kollaps über Jahrzehnte.',
    source: 'Weltbank / UNESCO',
  },
  {
    id: 'health-spiral',
    type: 'self-inflicted',
    title: 'Kollaps der Frauen- & Kinder-Gesundheit',
    metric: 'Direkter Fachkräftemangel',
    description:
      'Taliban-Dekrete verbieten männlichen Ärzten oft die Behandlung von Frauen – gleichzeitig wird die Ausbildung neuer Ärztinnen und Hebammen blockiert. Laut UNICEF steigen Mütter- und Kindersterblichkeit dadurch direkt.',
    source: 'UNICEF',
  },
  {
    id: 'climate-geography',
    type: 'exogenous',
    title: 'Dürren, Klimaschocks & Binnenlage',
    metric: 'Strukturelle Verwundbarkeit',
    description:
      'Mehrjährige schwere Dürren, Überschwemmungen, fehlender Zugang zum Meer und Jahrzehnte Kriegszerstörung treffen die Landwirtschaft als wichtigste Lebensgrundlage hart – unabhängig vom Regime.',
    source: 'Weltbank / UN OCHA',
  },
  {
    id: 'aid-shock',
    type: 'exogenous',
    title: 'Wegfall der Republik-Haushaltshilfe',
    metric: '~75 % Staatsbudget bis 2021',
    description:
      'Vor August 2021 finanzierten ausländische Geber rund drei Viertel des afghanischen Staatshaushalts. Der abrupte Stopp nach dem Kollaps der Republik hinterließ eine tiefe strukturelle Finanzlücke.',
    source: 'SIGAR / Weltbank',
  },
];

export function ScarcityVsSabotage() {
  const [filter, setFilter] = useState<CauseFilter>('all');

  const visibleCauses =
    filter === 'all' ? CAUSES : CAUSES.filter((c) => c.type === filter);

  return useI18n().localize((
    <section
      id="selbstsabotage"
      aria-label="Mangel vs. Selbstsabotage"
      className="scroll-mt-16 border-b border-[#232B3A] pb-14"
    >
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-[10.5px] font-medium tracking-[0.16em] text-slate-400 uppercase">
            Modul 04 · Ressourcenknappheit vs. ideologische Selbstzerstörung
          </span>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-[#F4F1EA] sm:text-3xl">
            Wie viel Not ist Schicksal – und wie viel hausgemachte Sabotage?
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-400">
            Taliban-Unterstützer erklären die Krise mit Dürre und westlichen Sanktionen.
            Doch UN- und Weltbankdaten zeigen: Das Regime vernichtet durch ideologische
            Verbote gezielt seine eigene Wirtschaftskraft.
          </p>
        </div>

        <div className="inline-flex shrink-0 flex-wrap rounded-full border border-[#232B3A] bg-[#111620] p-1">
          {[
            { id: 'all', label: 'Alle Ursachen' },
            { id: 'self-inflicted', label: 'Hausgemacht (Ideologie)' },
            { id: 'exogenous', label: 'Ressourcen / Schocks' },
          ].map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as CauseFilter)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'bg-[#F4F1EA] text-[#0B0E14]'
                    : 'text-slate-400 hover:text-[#F4F1EA]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Macro Impact Bars */}
      <div className="mb-6 rounded-2xl border border-[#232B3A] bg-[#111620] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-slate-300 uppercase">
            Jährlicher BIP-Schaden allein durch Frauen-Ausschluss (vs. eingefrorene Reserven)
          </span>
          <span className="font-mono text-[11px] text-red-300">
            Hausgemachter Dauerschaden
          </span>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-red-500/30 bg-[#0B0E14] p-4">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-slate-300">
                Sofortverlust durch Arbeitsverbot (UNDP)
              </span>
              <span className="font-mono text-lg font-bold text-red-400">
                ~1,0 Mrd. $ / Jahr
              </span>
            </div>
            <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-[#232B3A]">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '71%' }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="h-full rounded-full bg-red-500"
              />
            </div>
            <p className="mt-2 text-[11px] text-slate-400">
              Entspricht ~5 % der gesamten jährlichen Wirtschaftsleistung Afghanistans.
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/30 bg-[#0B0E14] p-4">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-slate-300">
                Kombiniert: Arbeits- &amp; Bildungsverbot (Weltbank)
              </span>
              <span className="font-mono text-lg font-bold text-amber-400">
                &gt;1,4 Mrd. $ / Jahr
              </span>
            </div>
            <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-[#232B3A]">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="h-full rounded-full bg-amber-500"
              />
            </div>
            <p className="mt-2 text-[11px] text-slate-400">
              Alle 2,5 Jahre verliert das Land so viel Wert wie im Schweizer „Afghan Fund“ (3,5 Mrd. $) liegt.
            </p>
          </div>
        </div>
      </div>

      {/* Cause Cards Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visibleCauses.map((cause) => {
          const isSelf = cause.type === 'self-inflicted';
          return (
            <div
              key={cause.id}
              className={`flex flex-col justify-between rounded-2xl border p-5 ${
                isSelf
                  ? 'border-red-500/35 bg-[#131722]'
                  : 'border-[#232B3A] bg-[#111620]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                      isSelf
                        ? 'border-red-500/40 bg-red-500/10 text-red-300'
                        : 'border-slate-600 bg-slate-800/70 text-slate-300'
                    }`}
                  >
                    {isSelf ? (
                      cause.id === 'health-spiral' ? (
                        <HeartPulse className="h-3 w-3" />
                      ) : (
                        <AlertTriangle className="h-3 w-3" />
                      )
                    ) : (
                      <CloudRain className="h-3 w-3" />
                    )}
                    {isSelf ? '100 % Hausgemacht' : 'Strukturell / Exogen'}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-xl font-semibold text-[#F4F1EA]">
                  {cause.title}
                </h3>
                <div
                  className={`mt-1 font-mono text-sm font-bold ${
                    isSelf ? 'text-red-300' : 'text-sky-300'
                  }`}
                >
                  {cause.metric}
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {cause.description}
                </p>
              </div>

              <div className="mt-4 border-t border-[#232B3A] pt-2.5 font-mono text-[10.5px] text-slate-500">
                Quelle: {cause.source}
              </div>
            </div>
          );
        })}
      </div>

      {/* PR Mythos Contrast: Who feeds people vs Who pays the regime */}
      <div className="mt-6 rounded-2xl border border-[#232B3A] bg-[#111620] p-5 sm:p-6">
        <div className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-slate-400 uppercase">
          <Scale className="h-3.5 w-3.5 text-amber-400" />
          <span>Der PR-Mythos entlarvt: Wer stillt den Hunger – und wer füllt Kabuls Kassen?</span>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-sky-400/30 bg-[#0B0E14] p-4">
            <span className="font-mono text-[10.5px] font-semibold text-sky-300 uppercase">
              Westliche Geber (USA · EU · Deutschland)
            </span>
            <h4 className="mt-1 font-serif text-lg font-semibold text-[#F4F1EA]">
              Zahlen die Überlebenshilfe am Regime vorbei
            </h4>
            <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-300">
              <li>• Finanzieren den Hauptteil der UN-/WFP-Nahrungsmittel- und Nothilfe direkt für Zivilisten.</li>
              <li>• Schließen 0 Rohstoff- oder Staatsverträge mit der Taliban-Verwaltung ab.</li>
              <li>• Kritikpunkt: Trotz Sanktionen öffnen einzelne EU-Staaten technische Abschiebekanäle.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-red-500/30 bg-[#0B0E14] p-4">
            <span className="font-mono text-[10.5px] font-semibold text-red-300 uppercase">
              Nachbarn &amp; Großmächte (CN · RU · UZ · IR)
            </span>
            <h4 className="mt-1 font-serif text-lg font-semibold text-[#F4F1EA]">
              „Wirtschaftskooperation“ füllt vor allem Regime-Zölle
            </h4>
            <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-300">
              <li>• Exportieren Treibstoff, Mehl und Konsumgüter gegen harte Devisen – keine kostenlose Hungerhilfe.</li>
              <li>• Sichern sich Öl, Kupfer und Transitrouten (~94 % aller Importe) und erzeugen damit Steuern &amp; Zölle für Kabul.</li>
              <li>• Gleichzeitig schieben Nachbarn (Iran, Pakistan) Hunderttausende Afghanen in genau diese Armut zurück.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  ));
}
