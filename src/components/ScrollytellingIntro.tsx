'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, Lock, ShieldAlert, TrendingUp } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';

interface ScrollStep {
  id: number;
  kicker: string;
  title: string;
  body: string;
  metric: string;
  metricLabel: string;
}

const STEPS: ScrollStep[] = [
  {
    id: 0,
    kicker: '01 · 2001–2021',
    title: 'Mehr Geld als im Marshallplan – aber ohne Fundament',
    body: 'Zwischen 2001 und 2021 bewilligten die USA laut SIGAR rund 145 Milliarden US-Dollar für den Wiederaufbau Afghanistans – inflationsbereinigt mehr als für den gesamten Marshallplan in 16 europäischen Staaten (~125 Mrd. USD). Doch rund 60 % davon flossen in Armee und Polizei statt in tragfähige Institutionen.',
    metric: '145 Mrd. $',
    metricLabel: 'US-Wiederaufbauhilfe 2001–2021 (SIGAR)',
  },
  {
    id: 1,
    kicker: '02 · August 2021',
    title: 'Westliche Isolation gegen „Gender-Apartheid“',
    body: 'Nach der Machtübernahme der Taliban und dem systematischen Ausschluss von Frauen aus Schulen, Universitäten und Öffentlichkeit friert der Westen rund 7 Mrd. USD der Zentralbankreserven ein, stoppt Entwicklungshilfe und verhängt strikte Nicht-Anerkennung.',
    metric: '7,0 Mrd. $',
    metricLabel: 'Eingefrorene Zentralbankreserven',
  },
  {
    id: 2,
    kicker: '03 · 2022–2025',
    title: 'Die Sanktionsmauer wird von innen umgangen',
    body: 'Während Washington und Brüssel auf Menschenrechts-Auflagen bestehen, füllen regionale Akteure das Vakuum: Peking akkreditiert Botschafter für Kupfer und Öl, Moskau streicht die Taliban von der Terrorliste, Taschkent und Teheran öffnen Transitkorridore.',
    metric: '94 %',
    metricLabel: 'Afgh. Importe über Zentralasien & Iran',
  },
  {
    id: 3,
    kicker: '04 · Stand 2026',
    title: 'Das Scheitern des Marshallplan-Effekts',
    body: 'Ein wirtschaftlicher Hebel für Menschenrechte existiert nur, wenn alle Schlüsselstaaten an einem Strang ziehen. Doch 2026 sitzt kein einziger Akteur im Quadranten „Kooperation + Menschenrechte“ – fünf stabilisieren das Regime, zwei isolieren es wirkungslos, Pakistan steckt im Konflikt.',
    metric: '0 von 8',
    metricLabel: 'Akteure im Marshallplan-Quadranten',
  },
];

export function ScrollytellingIntro() {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const nodes = stepRefs.current.filter(
      (node): node is HTMLButtonElement => node !== null,
    );
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const idx = Number(visible[0].target.getAttribute('data-step-index'));
          if (!Number.isNaN(idx)) {
            setActiveStep(idx);
          }
        }
      },
      { rootMargin: '-34% 0px -38% 0px', threshold: [0.2, 0.5, 0.8] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const current = STEPS[activeStep];

  return useI18n().localize((
    <section
      id="marshallplan"
      aria-label="Scrollytelling-Intro: Der Marshallplan-Mythos"
      className="scroll-mt-16 border-b border-[#232B3A] pb-14"
    >
      <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-[10.5px] font-medium tracking-[0.16em] text-slate-400 uppercase">
            Modul 01 · Scrollytelling-Intro
          </span>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-[#F4F1EA] sm:text-3xl">
            Der Marshallplan-Mythos: Vom Wiederaufbau zur realpolitischen Blockade
          </h2>
        </div>
        <span className="font-mono text-[11px] text-slate-400">
          Scrollen oder Schritt wählen ({activeStep + 1} / {STEPS.length})
        </span>
      </div>

      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        {/* Sticky Visual Stage */}
        <div className="lg:sticky lg:top-20 lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-[#232B3A] bg-[#111620] shadow-2xl shadow-black/40">
            <div className="flex items-center justify-between border-b border-[#232B3A] px-5 py-3.5">
              <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-slate-400 uppercase">
                {current.kicker}
              </span>
              <div className="flex items-center gap-1.5">
                {STEPS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Schritt ${s.id + 1}`}
                    onClick={() => setActiveStep(s.id)}
                    className={`h-1.5 cursor-pointer rounded-full transition-all ${
                      s.id === activeStep
                        ? 'w-6 bg-[#F4F1EA]'
                        : 'w-2 bg-slate-700 hover:bg-slate-500'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="min-h-[340px] p-6 sm:min-h-[380px] sm:p-8">
              <AnimatePresence mode="wait">
                {activeStep === 0 && (
                  <motion.div
                    key="step-0"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div>
                        <p className="font-mono text-[11px] text-slate-400 uppercase">
                          Inflationsbereinigter Vergleich (in Mrd. USD)
                        </p>
                        <h3 className="mt-1 font-serif text-xl font-semibold text-[#F4F1EA]">
                          Warum das Geld keinen zweiten Marshallplan schuf
                        </h3>
                      </div>
                      <TrendingUp className="h-5 w-5 shrink-0 text-amber-400" />
                    </div>

                    <div className="space-y-5">
                      {/* Marshall Plan Bar */}
                      <div>
                        <div className="mb-1.5 flex items-center justify-between text-xs">
                          <span className="font-medium text-slate-300">
                            Marshallplan (1948–1952 · 16 europäische Staaten)
                          </span>
                          <span className="font-mono font-semibold text-emerald-300">
                            ~125 Mrd. $
                          </span>
                        </div>
                        <div className="h-9 w-full overflow-hidden rounded-lg border border-[#232B3A] bg-[#0B0E14] p-1">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: '84%' }}
                            transition={{ duration: 0.6, ease: 'easeOut' }}
                            className="flex h-full items-center rounded bg-emerald-500/80 px-3 font-mono text-[11px] font-semibold text-[#0B0E14]"
                          >
                            Wirtschaft &amp; Infrastruktur (~100 %)
                          </motion.div>
                        </div>
                      </div>

                      {/* Afghanistan Reconstruction Bar */}
                      <div>
                        <div className="mb-1.5 flex items-center justify-between text-xs">
                          <span className="font-medium text-[#F4F1EA]">
                            US-Wiederaufbau Afghanistan (2001–2021 · 1 Land)
                          </span>
                          <span className="font-mono font-semibold text-amber-300">
                            ~145 Mrd. $
                          </span>
                        </div>
                        <div className="flex h-9 w-full overflow-hidden rounded-lg border border-[#232B3A] bg-[#0B0E14] p-1">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: '61%' }}
                            transition={{ duration: 0.6, ease: 'easeOut' }}
                            className="flex h-full items-center truncate rounded-l bg-red-500/85 px-2.5 font-mono text-[11px] font-semibold text-[#0B0E14]"
                          >
                            ~60 % Sicherheitssektor (&gt;90 Mrd. $)
                          </motion.div>
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: '39%' }}
                            transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
                            className="flex h-full items-center truncate rounded-r bg-amber-400/85 px-2.5 font-mono text-[11px] font-semibold text-[#0B0E14]"
                          >
                            Zivil &amp; Verwaltung
                          </motion.div>
                        </div>
                      </div>
                    </div>

                    <p className="border-t border-[#232B3A] pt-4 text-xs leading-relaxed text-slate-400">
                      Befund laut SIGAR: Während der Marshallplan bestehende
                      Industriegesellschaften wiederbelebte, versickerte ein Großteil der
                      Afghanistan-Mittel im Aufbau einer Sicherheitsarchitektur, die im August
                      2021 binnen Tagen kollabierte.
                    </p>
                  </motion.div>
                )}

                {activeStep === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div>
                        <p className="font-mono text-[11px] text-sky-400 uppercase">
                          Finanzielle &amp; diplomatische Quarantäne
                        </p>
                        <h3 className="mt-1 font-serif text-xl font-semibold text-[#F4F1EA]">
                          Westliche Maximal-Sanktionen nach der Machtübernahme
                        </h3>
                      </div>
                      <Lock className="h-5 w-5 shrink-0 text-sky-400" />
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-sky-400/30 bg-[#0B0E14] p-4">
                        <span className="font-mono text-[10.5px] text-sky-300 uppercase">
                          Eingefrorene Reserven (DAB)
                        </span>
                        <div className="mt-2 font-mono text-3xl font-bold text-[#F4F1EA]">
                          7,0 Mrd. $
                        </div>
                        <div className="mt-3 space-y-2 text-xs text-slate-300">
                          <div className="flex justify-between rounded bg-[#161D2B] px-2.5 py-1.5">
                            <span>Schweizer „Afghan Fund“</span>
                            <span className="font-mono text-sky-300">3,5 Mrd. $</span>
                          </div>
                          <div className="flex justify-between rounded bg-[#161D2B] px-2.5 py-1.5">
                            <span>Blockiert / US-Klagen</span>
                            <span className="font-mono text-slate-400">3,5 Mrd. $</span>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-xl border border-[#232B3A] bg-[#0B0E14] p-4">
                        <span className="font-mono text-[10.5px] text-slate-400 uppercase">
                          Kernbedingung des Westens
                        </span>
                        <div className="mt-2 font-serif text-lg font-semibold text-[#F4F1EA]">
                          Rücknahme der „Gender-Apartheid“
                        </div>
                        <ul className="mt-3 space-y-1.5 text-xs text-slate-400">
                          <li>• Verbot weiterführender Mädchenschulen &amp; Unis</li>
                          <li>• Arbeitsverbot für Frauen bei UN &amp; NGOs</li>
                          <li>• Stopp direkter Entwicklungshilfe (nur Nothilfe)</li>
                        </ul>
                      </div>
                    </div>

                    <p className="border-t border-[#232B3A] pt-4 text-xs leading-relaxed text-slate-400">
                      Die westliche Logik: Wirtschaftlicher Druck erzwingt politische
                      Zugeständnisse. Voraussetzung wäre jedoch gewesen, dass auch die Nachbarn
                      mitziehen.
                    </p>
                  </motion.div>
                )}

                {activeStep === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div>
                        <p className="font-mono text-[11px] text-red-400 uppercase">
                          Geopolitischer Bypass · 2022–2025
                        </p>
                        <h3 className="mt-1 font-serif text-xl font-semibold text-[#F4F1EA]">
                          Wie Nachbarn &amp; Großmächte die Isolation unterlaufen
                        </h3>
                      </div>
                      <ShieldAlert className="h-5 w-5 shrink-0 text-red-400" />
                    </div>

                    <div className="space-y-2.5">
                      {[
                        {
                          actor: 'Russland (Juli 2025)',
                          action: 'Von Terrorliste gestrichen & offiziell diplomatisch anerkannt',
                          driver: 'IS-K-Abwehr & Zentralasien-Einfluss',
                          color: '#EF4444',
                        },
                        {
                          actor: 'China (2023–2024)',
                          action: 'Botschafter akkreditiert · Amu-Darja-Öl & Kupfermine Mes Aynak',
                          driver: 'Rohstoffe & Xinjiang-Sicherheit',
                          color: '#EF4444',
                        },
                        {
                          actor: 'Usbekistan & Iran (2023–2026)',
                          action: 'Übernehmen ~94 % aller Importe über Nord- & Westkorridore',
                          driver: 'Transitmonopol, Hafen Tschabahar & Wasserrechte',
                          color: '#F59E0B',
                        },
                      ].map((row) => (
                        <div
                          key={row.actor}
                          className="rounded-xl border border-[#232B3A] bg-[#0B0E14] px-4 py-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="flex items-center gap-2 text-xs font-semibold text-[#F4F1EA]">
                              <span
                                className="h-2 w-2 rounded-full"
                                style={{ backgroundColor: row.color }}
                              />
                              {row.actor}
                            </span>
                            <span className="font-mono text-[10.5px] text-slate-400">
                              Motiv: {row.driver}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-slate-300">{row.action}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeStep === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-5"
                  >
                    <div>
                      <p className="font-mono text-[11px] text-emerald-400 uppercase">
                        Bilanz 2026 · Verteilung in der Positionsmatrix
                      </p>
                      <h3 className="mt-1 font-serif text-xl font-semibold text-[#F4F1EA]">
                        Die Asymmetrie auf einen Blick
                      </h3>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-xl border border-sky-400/30 bg-sky-400/5 p-3.5">
                        <span className="font-mono text-[10px] text-sky-300 uppercase">
                          Isolation &amp; Sanktionen
                        </span>
                        <div className="mt-1 font-mono text-2xl font-bold text-[#F4F1EA]">
                          2 Akteure
                        </div>
                        <p className="mt-0.5 text-[11px] text-slate-400">
                          USA, EU / Deutschland
                        </p>
                      </div>

                      <div className="rounded-xl border border-emerald-400/40 border-dashed bg-emerald-400/5 p-3.5">
                        <span className="font-mono text-[10px] text-emerald-300 uppercase">
                          Marshallplan-Quadrant
                        </span>
                        <div className="mt-1 font-mono text-2xl font-bold text-emerald-300">
                          0 Akteure
                        </div>
                        <p className="mt-0.5 text-[11px] text-slate-400">
                          Komplett leer
                        </p>
                      </div>

                      <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-3.5">
                        <span className="font-mono text-[10px] text-amber-300 uppercase">
                          Konfrontation &amp; Bruch
                        </span>
                        <div className="mt-1 font-mono text-2xl font-bold text-[#F4F1EA]">
                          1 Akteur
                        </div>
                        <p className="mt-0.5 text-[11px] text-slate-400">
                          Pakistan (TTP-Krise)
                        </p>
                      </div>

                      <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-3.5">
                        <span className="font-mono text-[10px] text-red-300 uppercase">
                          Realpolitische Stabilisierung
                        </span>
                        <div className="mt-1 font-mono text-2xl font-bold text-[#F4F1EA]">
                          5 Akteure
                        </div>
                        <p className="mt-0.5 text-[11px] text-slate-400">
                          RU, CN, UZ, IR, IN
                        </p>
                      </div>
                    </div>

                    <a
                      href="#matrix"
                      className="inline-flex items-center gap-2 rounded-full border border-[#F4F1EA]/50 bg-[#F4F1EA] px-4 py-2 text-xs font-semibold text-[#0B0E14] transition hover:bg-white"
                    >
                      <span>Interaktive 4-Quadranten-Matrix erkunden</span>
                      <ArrowDown className="h-3.5 w-3.5" />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-between border-t border-[#232B3A] bg-[#0B0E14]/60 px-5 py-3">
              <span className="text-xs text-slate-400">{current.metricLabel}</span>
              <span className="font-mono text-sm font-semibold text-[#F4F1EA]">
                {current.metric}
              </span>
            </div>
          </div>
        </div>

        {/* Scroll Narrative Cards */}
        <div className="space-y-4 lg:col-span-5">
          {STEPS.map((step) => {
            const isActive = step.id === activeStep;
            return (
              <button
                key={step.id}
                ref={(el) => {
                  stepRefs.current[step.id] = el;
                }}
                data-step-index={step.id}
                type="button"
                onClick={() => setActiveStep(step.id)}
                className={`w-full cursor-pointer rounded-2xl border p-5 text-left transition-all duration-200 ${
                  isActive
                    ? 'border-[#F4F1EA]/50 bg-[#151C29] shadow-lg shadow-black/30'
                    : 'border-[#232B3A] bg-[#111620]/70 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-slate-400 uppercase">
                    {step.kicker}
                  </span>
                  <span className="font-mono text-xs font-semibold text-amber-300">
                    {step.metric}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-lg font-semibold text-[#F4F1EA] sm:text-xl">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {step.body}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  ));
}
