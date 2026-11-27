'use client';

import { useMemo, useState } from 'react';
import { Globe2, GitCompare, ShieldAlert, Sparkles } from 'lucide-react';
import type {
  AiPerspective,
  NeighborAssessment,
  NeighborCountryId,
  NeighborStance,
} from '@/types/actor';
import { useI18n } from '@/i18n/I18nProvider';

interface NeighborStrategyMapProps {
  perspectives: AiPerspective[];
  activeModelId: string;
  onSelectModel: (id: string) => void;
}

interface CountryGeometry {
  id: NeighborCountryId;
  name: string;
  isDirectNeighbor: boolean;
  path: string;
  labelX: number;
  labelY: number;
  singleLine?: boolean;
}

const COUNTRIES: CountryGeometry[] = [
  {
    id: 'russia',
    name: 'Russland',
    isDirectNeighbor: false,
    path: 'M 150 12 L 670 12 L 670 52 L 150 52 Z',
    labelX: 410,
    labelY: 36,
    singleLine: true,
  },
  {
    id: 'turkmenistan',
    name: 'Turkmenistan',
    isDirectNeighbor: true,
    path: 'M 40 66 L 304 66 L 314 152 L 244 180 L 164 180 L 40 140 Z',
    labelX: 182,
    labelY: 114,
  },
  {
    id: 'uzbekistan',
    name: 'Usbekistan',
    isDirectNeighbor: true,
    path: 'M 308 66 L 452 66 L 442 152 L 318 152 Z',
    labelX: 381,
    labelY: 105,
  },
  {
    id: 'tajikistan',
    name: 'Tadschikistan',
    isDirectNeighbor: true,
    path: 'M 456 66 L 598 66 L 592 172 L 490 176 L 446 152 Z',
    labelX: 524,
    labelY: 114,
  },
  {
    id: 'china',
    name: 'China',
    isDirectNeighbor: true,
    path: 'M 602 66 L 792 66 L 792 282 L 615 282 L 586 206 L 596 172 Z',
    labelX: 696,
    labelY: 168,
  },
  {
    id: 'iran',
    name: 'Iran',
    isDirectNeighbor: true,
    path: 'M 26 144 L 164 184 L 244 184 L 238 345 L 188 412 L 26 412 Z',
    labelX: 132,
    labelY: 282,
  },
  {
    id: 'pakistan',
    name: 'Pakistan',
    isDirectNeighbor: true,
    path: 'M 242 350 L 370 362 L 460 288 L 496 218 L 582 208 L 610 286 L 560 472 L 242 472 Z',
    labelX: 438,
    labelY: 386,
  },
  {
    id: 'india',
    name: 'Indien',
    isDirectNeighbor: false,
    path: 'M 614 288 L 792 288 L 792 472 L 566 472 Z',
    labelX: 690,
    labelY: 378,
  },
];

const AFGHANISTAN_PATH =
  'M 248 184 L 320 156 L 442 156 L 490 180 L 592 176 L 582 204 L 492 214 L 456 286 L 368 358 L 242 346 Z';

const STANCE_META: Record<
  NeighborStance,
  { label: string; color: string; bgClass: string }
> = {
  stabilizer: {
    label: 'Regime-Stabilisierer',
    color: '#EF4444',
    bgClass: 'border-red-500/40 bg-red-500/12 text-red-300',
  },
  leverage: {
    label: 'Schlüsselhebel',
    color: '#F59E0B',
    bgClass: 'border-amber-500/40 bg-amber-500/12 text-amber-300',
  },
  conflict: {
    label: 'Konfliktpartei',
    color: '#FB923C',
    bgClass: 'border-orange-500/40 bg-orange-500/12 text-orange-300',
  },
  distance: {
    label: 'Distanz / Opposition',
    color: '#34D399',
    bgClass: 'border-emerald-500/40 bg-emerald-500/12 text-emerald-300',
  },
  pragmatic: {
    label: 'Pragmatisch-abwartend',
    color: '#38BDF8',
    bgClass: 'border-sky-400/40 bg-sky-400/12 text-sky-300',
  },
};

function getComparisonMetrics(
  countryId: NeighborCountryId,
  perspectives: AiPerspective[],
) {
  const entries = perspectives
    .map((p) => ({
      model: p,
      assessment: p.neighborAssessments?.find((a) => a.countryId === countryId) ?? null,
    }))
    .filter(
      (item): item is { model: AiPerspective; assessment: NeighborAssessment } =>
        item.assessment !== null,
    );

  if (entries.length < 2) {
    return {
      entries,
      comparable: false,
      spread: 0,
      stanceDisagreement: false,
      color: '#475569',
      badge: entries.length === 1 ? '1 KI' : 'Offen',
      statusLabel: 'Vergleich ab 2 KI-Modellen möglich',
    };
  }

  const scores = entries.map((e) => e.assessment.leverageScore);
  const spread = Math.max(...scores) - Math.min(...scores);
  const uniqueStances = new Set(entries.map((e) => e.assessment.stance)).size;
  const stanceDisagreement = uniqueStances > 1;

  if (spread >= 2.5 || (stanceDisagreement && spread >= 1.5)) {
    return {
      entries,
      comparable: true,
      spread,
      stanceDisagreement,
      color: '#EF4444',
      badge: `Abstand ${spread.toFixed(1)}`,
      statusLabel: 'KIs sind sich uneinig',
    };
  }

  if (spread >= 1.2 || stanceDisagreement) {
    return {
      entries,
      comparable: true,
      spread,
      stanceDisagreement,
      color: '#F59E0B',
      badge: `Abstand ${spread.toFixed(1)}`,
      statusLabel: 'KIs sehen es etwas unterschiedlich',
    };
  }

  return {
    entries,
    comparable: true,
    spread,
    stanceDisagreement,
    color: '#34D399',
    badge: 'Einig',
    statusLabel: 'KIs sind sich weitgehend einig',
  };
}

export function NeighborStrategyMap({
  perspectives,
  activeModelId,
  onSelectModel,
}: NeighborStrategyMapProps) {
  const [selectedCountryId, setSelectedCountryId] =
    useState<NeighborCountryId>('china');
  const [mapMode, setMapMode] = useState<'single' | 'compare'>('single');

  const activeModel =
    perspectives.find((p) => p.id === activeModelId) ?? perspectives[0];

  const comparableCount = perspectives.filter(
    (p) => (p.neighborAssessments?.length ?? 0) > 0,
  ).length;

  const selectedGeometry =
    COUNTRIES.find((c) => c.id === selectedCountryId) ?? COUNTRIES[0];

  const selectedSingleAssessment = useMemo(
    () =>
      activeModel?.neighborAssessments?.find(
        (a) => a.countryId === selectedCountryId,
      ) ?? null,
    [activeModel, selectedCountryId],
  );

  const selectedComparison = useMemo(
    () => getComparisonMetrics(selectedCountryId, perspectives),
    [perspectives, selectedCountryId],
  );

  return useI18n().localize((
    <div className="mt-6 rounded-2xl border border-[#232B3A] bg-[#111620] p-5 sm:p-6">
      {/* Header & Mode Switch */}
      <div className="flex flex-col gap-4 border-b border-[#232B3A] pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Globe2 className="h-4 w-4 text-sky-400" />
            <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-slate-300 uppercase">
              Nachbarländer-Strategiekarte (6 direkte Nachbarn + 2 Regionalmächte)
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-400 sm:text-sm">
            Klicke ein Land an, um die KI-Empfehlung für genau diesen Staat zu prüfen
            – oder vergleiche alle erfassten KI-Modelle direkt pro Land.
          </p>
        </div>

        <div
          role="group"
          aria-label="Kartenmodus wählen"
          className="inline-flex shrink-0 rounded-full border border-[#232B3A] bg-[#0B0E14] p-1"
        >
          <button
            type="button"
            onClick={() => setMapMode('single')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              mapMode === 'single'
                ? 'bg-[#F4F1EA] text-[#0B0E14]'
                : 'text-slate-400 hover:text-[#F4F1EA]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Einzel-KI ({activeModel?.modelName.split(' ')[0]})</span>
          </button>
          <button
            type="button"
            onClick={() => setMapMode('compare')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              mapMode === 'compare'
                ? 'bg-[#F4F1EA] text-[#0B0E14]'
                : 'text-slate-400 hover:text-[#F4F1EA]'
            }`}
          >
            <GitCompare className="h-3.5 w-3.5" />
            <span>KI-Vergleich ({comparableCount})</span>
          </button>
        </div>
      </div>

      {/* Main Map + Country Inspector */}
      <div className="mt-5 grid gap-6 lg:grid-cols-12">
        {/* Geographic SVG Map */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-xl border border-[#232B3A] bg-[#0B0E14] p-3">
            <svg
              viewBox="0 0 820 490"
              className="w-full select-none"
              role="img"
              aria-label="Strategiekarte: Afghanistan und seine 6 direkten Nachbarn plus Russland und Indien"
            >
              {/* Neighbor & Regional Power Polygons */}
              {COUNTRIES.map((country) => {
                const isSelected = country.id === selectedCountryId;
                const singleAssessment =
                  activeModel?.neighborAssessments?.find(
                    (a) => a.countryId === country.id,
                  ) ?? null;
                const comparison = getComparisonMetrics(country.id, perspectives);

                const fillHex =
                  mapMode === 'single'
                    ? singleAssessment
                      ? STANCE_META[singleAssessment.stance].color
                      : '#475569'
                    : comparison.color;

                const badgeText =
                  mapMode === 'single'
                    ? singleAssessment
                      ? `Einfluss ${singleAssessment.leverageScore.toFixed(1)}`
                      : 'Offen'
                    : comparison.badge;

                return (
                  <g
                    key={country.id}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`${country.name} auswählen`}
                    onClick={() => setSelectedCountryId(country.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedCountryId(country.id);
                      }
                    }}
                  >
                    <path
                      d={country.path}
                      fill={fillHex}
                      fillOpacity={isSelected ? 0.34 : 0.16}
                      stroke={isSelected ? '#F4F1EA' : fillHex}
                      strokeWidth={isSelected ? 2.6 : 1.3}
                      strokeDasharray={country.isDirectNeighbor ? undefined : '5 4'}
                    />

                    {country.singleLine ? (
                      <text
                        x={country.labelX}
                        y={country.labelY}
                        textAnchor="middle"
                        className="fill-[#F4F1EA] font-mono text-[12px] font-semibold"
                        pointerEvents="none"
                      >
                        {country.name} (Regionalmacht) · {badgeText}
                      </text>
                    ) : (
                      <g pointerEvents="none">
                        <text
                          x={country.labelX}
                          y={country.labelY}
                          textAnchor="middle"
                          className="fill-[#F4F1EA] text-[13.5px] font-bold"
                        >
                          {country.name}
                        </text>
                        <rect
                          x={country.labelX - 42}
                          y={country.labelY + 8}
                          width={84}
                          height={20}
                          rx={999}
                          fill="#0B0E14"
                          fillOpacity={0.85}
                          stroke={fillHex}
                          strokeOpacity={0.7}
                        />
                        <text
                          x={country.labelX}
                          y={country.labelY + 21.5}
                          textAnchor="middle"
                          className="fill-[#F4F1EA] font-mono text-[10.5px] font-semibold"
                        >
                          {badgeText}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Center: Afghanistan */}
              <g pointerEvents="none">
                <path
                  d={AFGHANISTAN_PATH}
                  fill="#161D2B"
                  stroke="#F4F1EA"
                  strokeWidth={2}
                  strokeOpacity={0.85}
                />
                <text
                  x={362}
                  y={248}
                  textAnchor="middle"
                  className="fill-[#F4F1EA] font-serif text-[19px] font-bold tracking-wide"
                >
                  AFGHANISTAN
                </text>
                <text
                  x={362}
                  y={267}
                  textAnchor="middle"
                  className="fill-slate-400 font-mono text-[10px]"
                >
                  6 direkte Grenzen · Wakhan → China
                </text>
              </g>
            </svg>

            {/* Legend */}
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#232B3A] pt-2.5 text-[11px] text-slate-400">
              {mapMode === 'single' ? (
                <div className="flex flex-wrap items-center gap-3">
                  {(['stabilizer', 'leverage', 'conflict', 'distance', 'pragmatic'] as const).map(
                    (stance) => (
                      <span key={stance} className="inline-flex items-center gap-1.5">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: STANCE_META[stance].color }}
                        />
                        <span>{STANCE_META[stance].label}</span>
                      </span>
                    ),
                  )}
                </div>
              ) : (
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-slate-300">Farbe = Wie einig sind sich die KIs?</span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span>Einig</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-amber-400" />
                    <span>Etwas unterschiedlich</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-red-400" />
                    <span>Uneinig</span>
                  </span>
                  <span className="text-slate-500">
                    (Gestrichelte Grenze = Regionalmacht ohne gemeinsame Grenze)
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Country Quick Chips */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {COUNTRIES.map((c) => {
              const isSelected = c.id === selectedCountryId;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedCountryId(c.id)}
                  className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                    isSelected
                      ? 'border-[#F4F1EA]/70 bg-[#1B2333] text-[#F4F1EA]'
                      : 'border-[#232B3A] bg-[#0B0E14] text-slate-400 hover:text-[#F4F1EA]'
                  }`}
                >
                  {c.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Country Dossier / Multi-AI Comparison */}
        <div className="flex flex-col justify-between rounded-xl border border-[#232B3A] bg-[#0B0E14] p-5 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full border border-[#2E384B] bg-[#111620] px-2.5 py-0.5 font-mono text-[10px] text-slate-300 uppercase">
                {selectedGeometry.isDirectNeighbor
                  ? 'Direkter Nachbarstaat'
                  : 'Regionale Großmacht'}
              </span>
              {mapMode === 'compare' && (
                <span className="font-mono text-[10.5px] text-slate-400">
                  {selectedComparison.statusLabel}
                </span>
              )}
            </div>

            <h3 className="mt-3 font-serif text-2xl font-semibold text-[#F4F1EA]">
              {selectedGeometry.name}
            </h3>

            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              <strong className="text-slate-300">Einfluss (0–10):</strong> Wie viel kann
              dieses Land laut der KI bewirken, damit sich die Lage der Frauen in
              Afghanistan verbessert? 0 = gar nichts, 10 = sehr viel.
              {mapMode === 'compare' && selectedComparison.comparable && (
                <>
                  {' '}Die Einschätzungen der KIs liegen hier{' '}
                  <strong className="text-slate-300">
                    {selectedComparison.spread.toFixed(1)} Punkte
                  </strong>{' '}
                  auseinander.
                </>
              )}
            </p>

            {mapMode === 'single' ? (
              selectedSingleAssessment ? (
                <div className="mt-4 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-semibold ${
                        STANCE_META[selectedSingleAssessment.stance].bgClass
                      }`}
                    >
                      {STANCE_META[selectedSingleAssessment.stance].label}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#F4F1EA]">
                      Einfluss: {selectedSingleAssessment.leverageScore.toFixed(1)} / 10
                    </span>
                  </div>

                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#232B3A]">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${selectedSingleAssessment.leverageScore * 10}%`,
                        backgroundColor:
                          STANCE_META[selectedSingleAssessment.stance].color,
                      }}
                    />
                  </div>

                  <div className="rounded-xl border border-[#232B3A] bg-[#111620] p-4">
                    <span className="font-mono text-[10px] text-sky-300 uppercase">
                      Empfehlung ({activeModel.modelName})
                    </span>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#F4F1EA]">
                      {selectedSingleAssessment.recommendedAction}
                    </p>
                  </div>

                  <div className="rounded-xl border border-red-500/25 bg-red-500/5 p-4">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] text-red-300 uppercase">
                      <ShieldAlert className="h-3.5 w-3.5" />
                      <span>Aktuelles Haupthindernis</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                      {selectedSingleAssessment.obstacle}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-4 rounded-xl border border-dashed border-[#2E384B] p-4 text-xs text-slate-400">
                  Für {activeModel?.modelName} liegt noch keine Länderbewertung zu{' '}
                  {selectedGeometry.name} vor.
                </div>
              )
            ) : (
              <div className="mt-4 space-y-3">
                {perspectives.map((model) => {
                  const item = model.neighborAssessments?.find(
                    (a) => a.countryId === selectedCountryId,
                  );
                  return (
                    <div
                      key={model.id}
                      onClick={() => onSelectModel(model.id)}
                      className="cursor-pointer rounded-xl border border-[#232B3A] bg-[#111620] p-3.5 transition hover:border-slate-500"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1.5 text-xs font-semibold text-[#F4F1EA]">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ backgroundColor: model.badgeColor }}
                          />
                          {model.modelName}
                        </span>
                        {item ? (
                          <span className="font-mono text-xs font-bold text-amber-300">
                            Einfluss {item.leverageScore.toFixed(1)} / 10
                          </span>
                        ) : (
                          <span className="font-mono text-[10px] text-slate-500">
                            Noch offen
                          </span>
                        )}
                      </div>

                      {item ? (
                        <>
                          <span
                            className={`mt-2 inline-block rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold ${STANCE_META[item.stance].bgClass}`}
                          >
                            Rolle: {STANCE_META[item.stance].label}
                          </span>
                          <p className="mt-2 text-xs leading-relaxed text-slate-200">
                            {item.recommendedAction}
                          </p>
                          <p className="mt-1.5 text-[11px] text-slate-400">
                            <strong>Haupthindernis:</strong> {item.obstacle}
                          </p>
                        </>
                      ) : (
                        <p className="mt-1.5 text-[11px] text-slate-500">
                          Dieses Modell hat noch keine Bewertung pro Nachbarland hinterlegt.
                        </p>
                      )}
                    </div>
                  );
                })}

                {comparableCount < 2 && (
                  <p className="rounded-lg border border-dashed border-[#2E384B] p-3 text-[11.5px] leading-relaxed text-slate-400">
                    Sobald Kimi oder ein weiteres KI-Modell seine Länderbewertungen in{' '}
                    <code className="font-mono text-slate-200">neighborAssessments[]</code>{' '}
                    einträgt, erscheinen alle Positionen zu {selectedGeometry.name} hier direkt
                    untereinander.
                  </p>
                )}
              </div>
            )}
          </div>

          <div className="mt-5 border-t border-[#232B3A] pt-3 font-mono text-[10.5px] text-slate-500">
            Hinweis: Länderbewertungen stammen explizit von den jeweiligen KI-Modellen.
          </div>
        </div>
      </div>
    </div>
  ));
}
