'use client';

import type { FC } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Quote,
  Scale,
  Share2,
  ShieldCheck,
  Target,
  X,
} from 'lucide-react';
import type { Actor } from '@/types/actor';
import { CATEGORY_CONFIG, getQuadrantForActor } from '@/utils/quadrants';
import { useI18n } from '@/i18n/I18nProvider';

interface ActorDrawerProps {
  actor: Actor | null;
  visibleActors: Actor[];
  year: '2021' | '2026';
  onClose: () => void;
  onSelectActor: (actor: Actor) => void;
  onOpenFactCard?: (actorId: string) => void;
}

function formatDelta(value: number): string {
  const rounded = Number(value.toFixed(1));
  if (rounded > 0) return `+${rounded.toFixed(1)}`;
  return rounded.toFixed(1);
}

export const ActorDrawer: FC<ActorDrawerProps> = ({
  actor,
  visibleActors,
  year,
  onClose,
  onSelectActor,
  onOpenFactCard,
}) => {
  const currentIndex = actor
    ? visibleActors.findIndex((item) => item.id === actor.id)
    : -1;

  const goPrev = () => {
    if (!actor || visibleActors.length <= 1 || currentIndex === -1) return;
    const prevIdx = (currentIndex - 1 + visibleActors.length) % visibleActors.length;
    onSelectActor(visibleActors[prevIdx]);
  };

  const goNext = () => {
    if (!actor || visibleActors.length <= 1 || currentIndex === -1) return;
    const nextIdx = (currentIndex + 1) % visibleActors.length;
    onSelectActor(visibleActors[nextIdx]);
  };

  return useI18n().localize((
    <AnimatePresence>
      {actor && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-actor-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 340, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-[#232B3A] bg-[#0F141E] text-[#F4F1EA] shadow-2xl"
          >
            {(() => {
              const cat = CATEGORY_CONFIG[actor.category];
              const quadrant = getQuadrantForActor(actor);
              const coopDelta = actor.cooperationScore - actor.scores2021.cooperationScore;
              const hrDelta = actor.humanRightsScore - actor.scores2021.humanRightsScore;
              const activeCoop =
                year === '2021' ? actor.scores2021.cooperationScore : actor.cooperationScore;
              const activeHr =
                year === '2021' ? actor.scores2021.humanRightsScore : actor.humanRightsScore;

              return (
                <>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between border-b border-[#232B3A] px-5 py-3.5 sm:px-6">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${cat.badgeClass}`}
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: cat.color }}
                        />
                        {cat.label}
                      </span>
                      <span
                        className={`hidden rounded-full border px-2.5 py-0.5 font-mono text-[11px] sm:inline-flex ${quadrant.badgeClass}`}
                      >
                        {quadrant.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={goPrev}
                        disabled={visibleActors.length <= 1}
                        aria-label="Vorheriger Akteur"
                        className="cursor-pointer rounded-lg border border-[#232B3A] bg-[#161D2B] p-1.5 text-slate-300 transition hover:border-slate-500 hover:text-[#F4F1EA] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        disabled={visibleActors.length <= 1}
                        aria-label="Nächster Akteur"
                        className="cursor-pointer rounded-lg border border-[#232B3A] bg-[#161D2B] p-1.5 text-slate-300 transition hover:border-slate-500 hover:text-[#F4F1EA] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={onClose}
                        aria-label="Dossier schließen"
                        className="ml-1 cursor-pointer rounded-lg border border-[#232B3A] bg-[#161D2B] p-1.5 text-slate-300 transition hover:border-slate-500 hover:text-[#F4F1EA]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Scrollable Dossier Content */}
                  <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-6">
                    <div className="flex items-start gap-4">
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-mono text-sm font-bold text-[#0B0E14] shadow-inner"
                        style={{ backgroundColor: cat.color }}
                      >
                        {actor.isoCode}
                      </div>
                      <div>
                        <h3
                          id="drawer-actor-title"
                          className="font-serif text-3xl leading-tight font-semibold text-[#F4F1EA]"
                        >
                          {actor.name}
                        </h3>
                        <p className="mt-1 font-mono text-xs text-slate-300">
                          Status: <span className="text-[#F4F1EA]">{actor.diplomaticStatus}</span>
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-slate-300">
                      {actor.summary}
                    </p>

                    {/* Score Comparison Gauges */}
                    <div className="mt-6 grid grid-cols-1 gap-3 rounded-xl border border-[#232B3A] bg-[#131926] p-4 sm:grid-cols-2">
                      <div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-400">Taliban-Kooperation ({year})</span>
                          <span className="font-mono font-semibold text-[#F4F1EA]">
                            {activeCoop.toFixed(1)} / 10
                          </span>
                        </div>
                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#232B3A]">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${activeCoop * 10}%`,
                              backgroundColor: cat.color,
                            }}
                          />
                        </div>
                        <div className="mt-1.5 font-mono text-[10.5px] text-slate-400">
                          Trend 2021→2026:{' '}
                          <span
                            className={
                              coopDelta >= 0 ? 'text-amber-300' : 'text-red-300'
                            }
                          >
                            {formatDelta(coopDelta)}
                          </span>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-slate-400">Menschenrechtsdruck ({year})</span>
                          <span className="font-mono font-semibold text-[#F4F1EA]">
                            {activeHr.toFixed(1)} / 10
                          </span>
                        </div>
                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#232B3A]">
                          <div
                            className="h-full rounded-full bg-sky-400 transition-all duration-300"
                            style={{
                              width: `${activeHr * 10}%`,
                            }}
                          />
                        </div>
                        <div className="mt-1.5 font-mono text-[10.5px] text-slate-400">
                          Trend 2021→2026:{' '}
                          <span className="text-sky-300">{formatDelta(hrDelta)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Transparent Sub-Scores */}
                    <div className="mt-5 rounded-xl border border-[#232B3A] bg-[#0B0E14]/70 p-4">
                      <div className="flex items-center gap-2 font-mono text-[10.5px] font-medium tracking-[0.14em] text-slate-400 uppercase">
                        <BarChart3 className="h-3.5 w-3.5 text-slate-400" />
                        <span>Scoring-Transparenz (Teil-Indikatoren 2026)</span>
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">Diplomatie</span>
                          <span className="font-mono text-slate-200">
                            {actor.subScores.diplomacy.toFixed(1)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">Sanktionen</span>
                          <span className="font-mono text-slate-200">
                            {actor.subScores.sanctions.toFixed(1)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">Handel &amp; Transit</span>
                          <span className="font-mono text-slate-200">
                            {actor.subScores.trade.toFixed(1)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">Nicht-Anerkennung</span>
                          <span className="font-mono text-slate-200">
                            {actor.subScores.nonRecognition.toFixed(1)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">Sicherheit / Rohstoffe</span>
                          <span className="font-mono text-slate-200">
                            {actor.subScores.security.toFixed(1)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">Frauenrechtsdruck</span>
                          <span className="font-mono text-slate-200">
                            {actor.subScores.womensRightsPressure.toFixed(1)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Key Interests */}
                    <div className="mt-6">
                      <div className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-slate-400 uppercase">
                        <Target className="h-3.5 w-3.5 text-slate-400" />
                        <span>Primärinteressen</span>
                      </div>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {actor.keyInterests.map((interest) => (
                          <span
                            key={interest}
                            className="rounded-lg border border-[#232B3A] bg-[#161D2B] px-3 py-1.5 text-xs font-medium text-slate-200"
                          >
                            {interest}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Hard Facts Timeline */}
                    <div className="mt-7">
                      <div className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-slate-400 uppercase">
                        <ShieldCheck className="h-3.5 w-3.5 text-slate-400" />
                        <span>Belegbare Fakten</span>
                      </div>
                      <ol className="mt-3 space-y-3 border-l border-[#232B3A] pl-4">
                        {actor.hardFacts.map((fact, idx) => (
                          <li key={`${actor.id}-fact-${idx}`} className="relative">
                            <span
                              className="absolute top-1.5 -left-[21px] h-2 w-2 rounded-full border border-[#0F141E]"
                              style={{ backgroundColor: cat.color }}
                            />
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded bg-[#1B2333] px-2 py-0.5 font-mono text-[11px] font-medium text-[#F4F1EA]">
                                {fact.year}
                              </span>
                              {fact.source &&
                                (fact.sourceUrl ? (
                                  <a
                                    href={fact.sourceUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 font-mono text-[10.5px] text-sky-400 hover:underline"
                                  >
                                    <span>Quelle: {fact.source}</span>
                                    <ExternalLink className="h-2.5 w-2.5" />
                                  </a>
                                ) : (
                                  <span className="font-mono text-[10.5px] text-slate-500">
                                    Quelle: {fact.source}
                                  </span>
                                ))}
                            </div>
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                              {fact.text}
                            </p>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* PR-Behauptung vs. Realität */}
                    <div className="mt-7 rounded-xl border border-[#232B3A] bg-[#0B0E14]/80 p-4 sm:p-5">
                      <div className="font-mono text-[10.5px] font-medium tracking-[0.14em] text-slate-400 uppercase">
                        Imageschaden-Check: PR-Behauptung vs. Realität
                      </div>
                      <div className="mt-3 space-y-2.5">
                        <div className="rounded-lg border border-[#232B3A] bg-[#111620] px-3.5 py-2.5">
                          <span className="font-mono text-[10px] text-slate-500 uppercase">
                            Offizielle PR-Darstellung
                          </span>
                          <p className="mt-0.5 text-xs text-slate-300">{actor.prClaim}</p>
                        </div>
                        <div
                          className="rounded-lg border border-[#232B3A] bg-[#151C29] px-3.5 py-2.5"
                          style={{ borderLeft: `3px solid ${cat.color}` }}
                        >
                          <span className="font-mono text-[10px] text-amber-300 uppercase">
                            Belegbare Realität
                          </span>
                          <p className="mt-0.5 text-sm font-medium text-[#F4F1EA]">
                            {actor.hardReality}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Contradiction Pull-Quote */}
                    <div className="mt-7 rounded-xl border border-[#232B3A] bg-[#131926] p-4 sm:p-5">
                      <div className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-slate-400 uppercase">
                        <Scale className="h-3.5 w-3.5 text-slate-400" />
                        <span>Rhetorik vs. Realpolitik</span>
                      </div>
                      <div className="mt-3 flex gap-3">
                        <Quote
                          className="mt-0.5 h-5 w-5 shrink-0 opacity-75"
                          style={{ color: cat.color }}
                        />
                        <p className="font-serif text-[16px] leading-relaxed text-[#F4F1EA] italic">
                          {actor.contradiction}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Drawer Footer Action */}
                  {onOpenFactCard && (
                    <div className="border-t border-[#232B3A] bg-[#0B0E14]/80 px-5 py-3.5 sm:px-6">
                      <button
                        type="button"
                        onClick={() => {
                          onOpenFactCard(actor.id);
                          onClose();
                        }}
                        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#F4F1EA]/40 bg-[#161D2B] px-4 py-2.5 text-xs font-semibold text-[#F4F1EA] transition hover:bg-[#1E2738]"
                      >
                        <Share2 className="h-3.5 w-3.5 text-sky-400" />
                        <span>Als Shareable Fact-Card generieren →</span>
                      </button>
                    </div>
                  )}
                </>
              );
            })()}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  ));
};
