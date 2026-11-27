'use client';

import { useState } from 'react';
import {
  AlertCircle,
  Bot,
  Check,
  Copy,
  GitCompare,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { NeighborStrategyMap } from '@/components/NeighborStrategyMap';
import type { AiPerspectivesData } from '@/types/actor';
import { useI18n } from '@/i18n/I18nProvider';

interface AiPerspectivesProps {
  data: AiPerspectivesData;
}

const WEIGHT_LABELS = [
  { key: 'regionalConditionality', label: 'Nachbarländer stellen Bedingungen', color: '#F59E0B' },
  { key: 'economicLeverage', label: 'Wirtschaftlicher Druck & Anreize', color: '#EF4444' },
  { key: 'grassrootsEmpowerment', label: 'Frauen direkt vor Ort unterstützen', color: '#34D399' },
  { key: 'diplomaticPressure', label: 'Diplomatischer Druck & Sanktionen', color: '#38BDF8' },
] as const;

export function AiPerspectives({ data }: AiPerspectivesProps) {
  const [selectedId, setSelectedId] = useState<string>(
    data.perspectives[0]?.id ?? 'gemini',
  );
  const [copied, setCopied] = useState(false);

  const active =
    data.perspectives.find((p) => p.id === selectedId) ?? data.perspectives[0];

  const handleCopyPrompt = async () => {
    await navigator.clipboard.writeText(data.benchmarkPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return useI18n().localize((
    <section
      id="ki-loesungen"
      aria-label="KI-Perspektiven und Multi-AI-Vergleich"
      className="scroll-mt-16 pb-6"
    >
      {/* Explicit AI Disclaimer Banner */}
      <div className="mb-6 rounded-2xl border border-sky-400/35 bg-sky-400/8 p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 rounded-lg border border-sky-400/40 bg-[#0B0E14] p-2 text-sky-300">
              <Bot className="h-4 w-4" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10.5px] font-bold tracking-[0.14em] text-sky-300 uppercase">
                  Explizite KI-Ausweisung · Strategie-Labor
                </span>
                <span className="rounded-full border border-sky-400/30 bg-[#0B0E14] px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                  {data.perspectives.length}{' '}
                  {data.perspectives.length === 1 ? 'KI-Modell erfasst' : 'KI-Modelle im Vergleich'}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                Die folgenden Lösungsvorschläge stammen ausdrücklich von{' '}
                <strong className="text-[#F4F1EA]">KI-Systemen</strong> und sind bewusst
                von den journalistischen Fakten in den Modulen 01–06 getrennt. Jedes
                ergänzte Modell beantwortet exakt denselben Benchmark-Prompt.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Header + Model Tabs */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-[10.5px] font-medium tracking-[0.16em] text-slate-400 uppercase">
            Modul 07 · KI-Empfehlungen &amp; Modell-Synthese
          </span>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-[#F4F1EA] sm:text-3xl">
            Wie ließe sich der Konflikt für ein würdiges Leben von Frauen lösen?
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {data.perspectives.map((item) => {
            const isActive = item.id === active.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? 'border-[#F4F1EA]/60 bg-[#F4F1EA] text-[#0B0E14]'
                    : 'border-[#232B3A] bg-[#111620] text-slate-300 hover:border-slate-500'
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: item.badgeColor }}
                />
                <span>{item.modelName}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active AI Model Recommendation */}
      {active && (
        <div className="rounded-2xl border border-[#232B3A] bg-[#111620] p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#232B3A] pb-4">
            <div className="flex items-center gap-3">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold"
                style={{
                  borderColor: `${active.badgeColor}66`,
                  backgroundColor: `${active.badgeColor}18`,
                  color: active.badgeColor,
                }}
              >
                <Sparkles className="h-3 w-3" />
                KI-Empfehlung · {active.modelName}
              </span>
              <span className="font-mono text-[11px] text-slate-400">
                Anbieter: {active.provider}
              </span>
            </div>
            <span className="font-mono text-[11px] text-slate-500">
              Stand: {active.date}
            </span>
          </div>

          {/* Core Thesis */}
          <div className="mt-5 rounded-xl border border-[#232B3A] bg-[#0B0E14] p-4 sm:p-5">
            <span className="font-mono text-[10.5px] tracking-[0.14em] text-slate-400 uppercase">
              Kernthese ({active.modelName})
            </span>
            <p className="mt-2 font-serif text-lg leading-relaxed text-[#F4F1EA] sm:text-xl">
              {active.coreThesis}
            </p>
          </div>

          {/* 4 Strategy Pillars */}
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {active.strategyPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-[#232B3A] bg-[#0E131C] p-4"
              >
                <h3 className="font-serif text-base font-semibold text-[#F4F1EA]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Neighbors vs West + Women Empowerment + Blind Spot + Weights */}
          <div className="mt-6 grid gap-5 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="rounded-xl border border-[#232B3A] bg-[#0B0E14] p-4">
                <span className="font-mono text-[10.5px] text-amber-300 uppercase">
                  Rolle Nachbarn vs. Westen
                </span>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {active.roleNeighborsVsWest}
                </p>
              </div>

              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4">
                <span className="font-mono text-[10.5px] text-emerald-300 uppercase">
                  Schutz &amp; Empowerment für Frauen vor Ort
                </span>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {active.womenEmpowermentFocus}
                </p>
              </div>

              <div className="rounded-xl border border-red-500/25 bg-red-500/5 p-4">
                <div className="flex items-center gap-1.5 font-mono text-[10.5px] text-red-300 uppercase">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>Größter blinder Fleck / Risiko</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  {active.blindSpot}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#232B3A] bg-[#0B0E14] p-4 sm:p-5 lg:col-span-5">
              <span className="font-mono text-[10.5px] tracking-[0.12em] text-slate-400 uppercase">
                Strategische Gewichtung ({active.modelName})
              </span>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Wie stark setzt diese KI auf welchen Ansatz? 0 = gar nicht, 10 = wichtigster
                Ansatz.
              </p>
              <div className="mt-4 space-y-4">
                {WEIGHT_LABELS.map((w) => {
                  const val = active.weights[w.key];
                  return (
                    <div key={w.key}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-300">{w.label}</span>
                        <span className="font-mono font-semibold text-[#F4F1EA]">
                          {val.toFixed(1)} / 10
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#232B3A]">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${val * 10}%`,
                            backgroundColor: w.color,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Geographic Neighbor Map */}
      {active && (
        <NeighborStrategyMap
          perspectives={data.perspectives}
          activeModelId={active.id}
          onSelectModel={setSelectedId}
        />
      )}

      {/* Multi-AI Synthesis & Benchmark Prompt */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Synthesis Panel (Consensus vs Divergence) */}
        <div className="rounded-2xl border border-[#232B3A] bg-[#111620] p-5 sm:p-6 lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-slate-300 uppercase">
              <GitCompare className="h-4 w-4 text-sky-400" />
              <span>Multi-KI-Synthese: Konsens vs. Differenzen</span>
            </div>
            <span className="font-mono text-[10.5px] text-slate-500">
              Update: {data.synthesis.lastUpdated}
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            {data.synthesis.comparisonSummary}
          </p>

          {data.synthesis.neighborDivergenceHighlight && (
            <div className="mt-3 rounded-xl border border-[#232B3A] bg-[#0B0E14] px-3.5 py-2.5 text-xs text-slate-300">
              <span className="font-mono text-[10px] font-semibold text-sky-300 uppercase">
                Länder-Fokus:{' '}
              </span>
              {data.synthesis.neighborDivergenceHighlight}
            </div>
          )}

          {data.perspectives.length >= 2 ? (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-500/30 bg-[#0B0E14] p-4">
                <span className="font-mono text-[10.5px] font-semibold text-emerald-300 uppercase">
                  Gemeinsame Sicht (Konsens)
                </span>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-300">
                  {data.synthesis.consensusPoints.map((pt) => (
                    <li key={pt}>• {pt}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-amber-500/30 bg-[#0B0E14] p-4">
                <span className="font-mono text-[10.5px] font-semibold text-amber-300 uppercase">
                  Unterschiede (Divergenz)
                </span>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-300">
                  {data.synthesis.divergencePoints.map((pt) => (
                    <li key={pt}>• {pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="mt-5 rounded-xl border border-dashed border-[#2E384B] bg-[#0B0E14]/70 p-4">
              <span className="font-mono text-[10.5px] font-semibold text-amber-300 uppercase">
                Multi-KI-Protokoll aktiv (AGENTS.md)
              </span>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Kopiere den Benchmark-Prompt rechts und stelle ihn weiteren KIs (z. B.
                Claude, GPT, DeepSeek oder Mistral). Sobald ein zweites Modell in{' '}
                <code className="font-mono text-slate-200">data/ai-perspectives.json</code>{' '}
                ergänzt wird, erscheinen hier automatisch die Vergleichssäulen{' '}
                <strong className="text-slate-200">Konsens</strong> und{' '}
                <strong className="text-slate-200">Unterschiede</strong>.
              </p>
            </div>
          )}
        </div>

        {/* Copyable Exact Benchmark Prompt */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#232B3A] bg-[#111620] p-5 sm:p-6 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-slate-300 uppercase">
                <Terminal className="h-4 w-4 text-amber-400" />
                <span>Identischer Benchmark-Prompt für andere KIs</span>
              </div>
              <button
                type="button"
                onClick={handleCopyPrompt}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#2E384B] bg-[#0B0E14] px-3 py-1.5 font-mono text-[11px] font-medium text-[#F4F1EA] transition hover:border-slate-400"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Kopiert!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Prompt kopieren</span>
                  </>
                )}
              </button>
            </div>

            <pre translate="no" className="mt-3 max-h-[290px] overflow-y-auto rounded-xl border border-[#232B3A] bg-[#0B0E14] p-4 font-mono text-[11.5px] leading-relaxed whitespace-pre-wrap text-slate-300">
              {data.benchmarkPrompt}
            </pre>
          </div>

          <p className="mt-3 font-mono text-[10.5px] text-slate-500">
            Hinweis: Dieser Prompt ist im Projekt fest hinterlegt – jede neue KI erhält
            exakt dieselbe Faktenbasis und Aufgabenstellung.
          </p>
        </div>
      </div>
    </section>
  ));
}
