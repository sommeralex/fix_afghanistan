'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { FC } from 'react';
import { scaleLinear } from 'd3-scale';
import { motion } from 'framer-motion';
import type { Actor, CategoryFilter, LabelPlacement } from '@/types/actor';
import { CATEGORY_CONFIG, QUADRANTS } from '@/utils/quadrants';
import { useI18n } from '@/i18n/I18nProvider';

interface QuadrantMatrixProps {
  actors: Actor[];
  activeFilter: CategoryFilter;
  selectedActorId: string | null;
  year: '2021' | '2026';
  showTrajectories: boolean;
  onSelectActor: (actor: Actor) => void;
}

const TICKS = [0, 2, 4, 6, 8, 10];

function getLabelOffset(
  placement: LabelPlacement,
  radius: number,
  isCompact: boolean,
): { dx: number; dy: number; textAnchor: 'start' | 'middle' | 'end' } {
  const gap = isCompact ? 7 : 10;
  switch (placement) {
    case 'left':
      return { dx: -(radius + gap), dy: 4, textAnchor: 'end' };
    case 'right':
      return { dx: radius + gap, dy: 4, textAnchor: 'start' };
    case 'top':
      return { dx: 0, dy: -(radius + gap), textAnchor: 'middle' };
    case 'bottom':
      return { dx: 0, dy: radius + gap + 10, textAnchor: 'middle' };
  }
}

function getActorCoords(actor: Actor, year: '2021' | '2026') {
  return year === '2021'
    ? { x: actor.scores2021.cooperationScore, y: actor.scores2021.humanRightsScore }
    : { x: actor.cooperationScore, y: actor.humanRightsScore };
}

export const QuadrantMatrix: FC<QuadrantMatrixProps> = ({
  actors,
  activeFilter,
  selectedActorId,
  year,
  showTrajectories,
  onSelectActor,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ width: 920, height: 560 });
  const [hoveredActorId, setHoveredActorId] = useState<string | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const nextWidth = el.clientWidth;
      if (!nextWidth) return;
      const nextHeight = nextWidth < 640 ? 440 : 560;
      setSize({ width: nextWidth, height: nextHeight });
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isCompact = size.width < 640;
  const margin = isCompact
    ? { top: 32, right: 22, bottom: 54, left: 48 }
    : { top: 40, right: 36, bottom: 64, left: 68 };

  const innerWidth = Math.max(220, size.width - margin.left - margin.right);
  const innerHeight = Math.max(260, size.height - margin.top - margin.bottom);
  const nodeRadius = isCompact ? 14 : 17;

  const xScale = useMemo(
    () => scaleLinear().domain([0, 10]).range([0, innerWidth]),
    [innerWidth],
  );
  const yScale = useMemo(
    () => scaleLinear().domain([0, 10]).range([innerHeight, 0]),
    [innerHeight],
  );

  const midX = xScale(5);
  const midY = yScale(5);

  const visibleActors = useMemo(
    () =>
      activeFilter === 'all'
        ? actors
        : actors.filter((actor) => actor.category === activeFilter),
    [actors, activeFilter],
  );

  const focusedActorId = hoveredActorId ?? selectedActorId;
  const focusedActor = useMemo(
    () => actors.find((a) => a.id === focusedActorId) ?? null,
    [actors, focusedActorId],
  );
  const hoveredActor = useMemo(
    () => actors.find((a) => a.id === hoveredActorId) ?? null,
    [actors, hoveredActorId],
  );

  const focusedCoords = useMemo(
    () => (focusedActor ? getActorCoords(focusedActor, year) : null),
    [focusedActor, year],
  );

  const hoveredCoords = useMemo(
    () => (hoveredActor ? getActorCoords(hoveredActor, year) : null),
    [hoveredActor, year],
  );

  const hoveredPosition = useMemo(() => {
    if (!hoveredActor || !hoveredCoords) return null;
    const cx = margin.left + xScale(hoveredCoords.x);
    const cy = margin.top + yScale(hoveredCoords.y);
    const placeLeft = cx > size.width * 0.62;
    const placeBelow = cy < size.height * 0.28;
    return {
      left: placeLeft ? Math.max(12, cx - 246) : Math.min(size.width - 246, cx + 22),
      top: placeBelow ? cy + 16 : Math.max(12, cy - 86),
    };
  }, [hoveredActor, hoveredCoords, margin.left, margin.top, size.height, size.width, xScale, yScale]);

  return useI18n().localize((
    <section
      aria-label="Interaktive 4-Quadranten-Matrix"
      className="overflow-hidden rounded-2xl border border-[#232B3A] bg-[#111620] shadow-2xl shadow-black/40"
    >
      {/* Card Header */}
      <div className="flex flex-col gap-3 border-b border-[#232B3A] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10px] font-medium tracking-[0.16em] text-slate-400 uppercase">
              Modul 02 · Interaktive Positionsmatrix
            </span>
            <span className="rounded border border-[#2E384B] bg-[#0B0E14] px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
              ZEITSTAND: {year}
            </span>
          </div>
          <h2 className="mt-1 font-serif text-xl font-semibold text-[#F4F1EA] sm:text-2xl">
            Kooperation mit den Taliban vs. Menschenrechtsdruck
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300">
          {(['neighbor', 'power', 'west'] as const).map((cat) => (
            <div key={cat} className="flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: CATEGORY_CONFIG[cat].color }}
              />
              <span>{CATEGORY_CONFIG[cat].label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* SVG Canvas Container */}
      <div ref={containerRef} className="relative w-full select-none">
        <svg
          width={size.width}
          height={size.height}
          viewBox={`0 0 ${size.width} ${size.height}`}
          className="block w-full overflow-visible"
          role="img"
          aria-label="Streudiagramm: Kooperation mit den Taliban (X-Achse, 0–10) gegen Menschenrechtsdruck und Sanktionen (Y-Achse, 0–10)"
        >
          <defs>
            <pattern
              id="marshall-hatch"
              width="10"
              height="10"
              patternTransform="rotate(45 0 0)"
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="10"
                stroke="#34D399"
                strokeOpacity="0.11"
                strokeWidth="1.5"
              />
            </pattern>
            {(['neighbor', 'power', 'west'] as const).map((cat) => (
              <marker
                key={`arrow-${cat}`}
                id={`trajectory-arrow-${cat}`}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill={CATEGORY_CONFIG[cat].color} />
              </marker>
            ))}
          </defs>

          <g transform={`translate(${margin.left}, ${margin.top})`}>
            {/* Quadrant Subtle Washes */}
            <rect x={0} y={0} width={midX} height={midY} fill="#38BDF8" fillOpacity={0.035} />
            <rect
              x={midX}
              y={0}
              width={innerWidth - midX}
              height={midY}
              fill="url(#marshall-hatch)"
            />
            <rect
              x={0}
              y={midY}
              width={midX}
              height={innerHeight - midY}
              fill="#F59E0B"
              fillOpacity={0.03}
            />
            <rect
              x={midX}
              y={midY}
              width={innerWidth - midX}
              height={innerHeight - midY}
              fill="#EF4444"
              fillOpacity={0.045}
            />

            {/* Gridlines */}
            {TICKS.map((tick) => {
              const x = xScale(tick);
              const y = yScale(tick);
              const isEdge = tick === 0 || tick === 10;
              return (
                <g key={tick}>
                  <line
                    x1={x}
                    y1={0}
                    x2={x}
                    y2={innerHeight}
                    stroke="#232B3A"
                    strokeWidth={isEdge ? 1.25 : 1}
                    strokeOpacity={isEdge ? 0.9 : 0.65}
                  />
                  <line
                    x1={0}
                    y1={y}
                    x2={innerWidth}
                    y2={y}
                    stroke="#232B3A"
                    strokeWidth={isEdge ? 1.25 : 1}
                    strokeOpacity={isEdge ? 0.9 : 0.65}
                  />
                </g>
              );
            })}

            {/* Midpoint Quadrant Axes (X=5, Y=5) */}
            <line
              x1={midX}
              y1={0}
              x2={midX}
              y2={innerHeight}
              stroke="#475569"
              strokeWidth={1.25}
              strokeDasharray="5 5"
            />
            <line
              x1={0}
              y1={midY}
              x2={innerWidth}
              y2={midY}
              stroke="#475569"
              strokeWidth={1.25}
              strokeDasharray="5 5"
            />

            {/* Quadrant Annotations */}
            <g pointerEvents="none">
              <text
                x={12}
                y={midY - 26}
                className="fill-sky-300/90 text-[11px] font-semibold tracking-[0.08em] uppercase"
              >
                {QUADRANTS.isolation.title}
              </text>
              {!isCompact && (
                <text x={12} y={midY - 11} className="fill-slate-400 text-[10.5px]">
                  {QUADRANTS.isolation.subtitle}
                </text>
              )}
            </g>

            <g pointerEvents="none">
              <text
                x={12}
                y={midY + 20}
                className="fill-amber-300/90 text-[11px] font-semibold tracking-[0.08em] uppercase"
              >
                {QUADRANTS.conflict.title}
              </text>
              {!isCompact && (
                <text x={12} y={midY + 35} className="fill-slate-400 text-[10.5px]">
                  {QUADRANTS.conflict.subtitle}
                </text>
              )}
            </g>

            <g pointerEvents="none">
              <text
                x={innerWidth - 12}
                y={midY + 20}
                textAnchor="end"
                className="fill-red-300/90 text-[11px] font-semibold tracking-[0.08em] uppercase"
              >
                {QUADRANTS.realpolitik.title}
              </text>
              {!isCompact && (
                <text
                  x={innerWidth - 12}
                  y={midY + 35}
                  textAnchor="end"
                  className="fill-slate-400 text-[10.5px]"
                >
                  {QUADRANTS.realpolitik.subtitle}
                </text>
              )}
            </g>

            {/* Top-Right: Empty Marshallplan-Mythos Callout */}
            <g pointerEvents="none" transform={`translate(${xScale(7.5)}, ${yScale(7.6)})`}>
              <rect
                x={isCompact ? -88 : -132}
                y={isCompact ? -30 : -36}
                width={isCompact ? 176 : 264}
                height={isCompact ? 60 : 72}
                rx={10}
                fill="#0B0E14"
                fillOpacity={0.78}
                stroke="#34D399"
                strokeOpacity={0.35}
                strokeDasharray="4 3"
              />
              <text
                x={0}
                y={isCompact ? -10 : -13}
                textAnchor="middle"
                className="fill-emerald-300 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase"
              >
                0 AKTEURE · LEERER QUADRANT
              </text>
              <text
                x={0}
                y={isCompact ? 7 : 7}
                textAnchor="middle"
                className="fill-[#F4F1EA] font-serif text-[13px] font-semibold sm:text-[15px]"
              >
                {QUADRANTS.marshall.title}
              </text>
              {!isCompact && (
                <text
                  x={0}
                  y={23}
                  textAnchor="middle"
                  className="fill-slate-400 text-[10.5px]"
                >
                  Kein Staat verbindet Handel mit Menschenrechten
                </text>
              )}
            </g>

            {/* Axis Ticks */}
            {TICKS.map((tick) => (
              <g key={`axis-${tick}`}>
                <text
                  x={xScale(tick)}
                  y={innerHeight + 20}
                  textAnchor="middle"
                  className="fill-slate-400 font-mono text-[11px]"
                >
                  {tick}
                </text>
                <text
                  x={-12}
                  y={yScale(tick) + 4}
                  textAnchor="end"
                  className="fill-slate-400 font-mono text-[11px]"
                >
                  {tick}
                </text>
              </g>
            ))}

            {/* Axis Titles */}
            <text
              x={innerWidth / 2}
              y={innerHeight + (isCompact ? 42 : 48)}
              textAnchor="middle"
              className="fill-slate-300 font-mono text-[10px] font-medium tracking-[0.14em] uppercase sm:text-[11px]"
            >
              Realpolitische &amp; wirtschaftliche Kooperation →
            </text>
            <text
              transform={`translate(${isCompact ? -34 : -48}, ${innerHeight / 2}) rotate(-90)`}
              textAnchor="middle"
              className="fill-slate-300 font-mono text-[10px] font-medium tracking-[0.14em] uppercase sm:text-[11px]"
            >
              Menschenrechtsdruck &amp; Sanktionen →
            </text>

            {/* 2021 -> 2026 Movement Trajectories */}
            {year === '2026' &&
              showTrajectories &&
              actors.map((actor) => {
                const isMatch = activeFilter === 'all' || actor.category === activeFilter;
                const x1 = xScale(actor.scores2021.cooperationScore);
                const y1 = yScale(actor.scores2021.humanRightsScore);
                const x2 = xScale(actor.cooperationScore);
                const y2 = yScale(actor.humanRightsScore);
                const dx = x2 - x1;
                const dy = y2 - y1;
                const dist = Math.hypot(dx, dy);
                if (dist < nodeRadius + 10) return null;

                const stopRatio = (dist - (nodeRadius + 5)) / dist;
                const endX = x1 + dx * stopRatio;
                const endY = y1 + dy * stopRatio;
                const cat = CATEGORY_CONFIG[actor.category];

                return (
                  <g
                    key={`traj-${actor.id}`}
                    pointerEvents="none"
                    opacity={isMatch ? 0.55 : 0.08}
                  >
                    <circle
                      cx={x1}
                      cy={y1}
                      r={4}
                      fill="#0B0E14"
                      stroke={cat.color}
                      strokeWidth={1.5}
                    />
                    <line
                      x1={x1}
                      y1={y1}
                      x2={endX}
                      y2={endY}
                      stroke={cat.color}
                      strokeWidth={1.5}
                      strokeDasharray="4 3"
                      markerEnd={`url(#trajectory-arrow-${actor.category})`}
                    />
                  </g>
                );
              })}

            {/* Dynamic Crosshair Guide for Focused Actor */}
            {focusedActor && focusedCoords && (
              <g pointerEvents="none">
                <line
                  x1={xScale(focusedCoords.x)}
                  y1={yScale(focusedCoords.y)}
                  x2={xScale(focusedCoords.x)}
                  y2={innerHeight}
                  stroke={CATEGORY_CONFIG[focusedActor.category].color}
                  strokeWidth={1}
                  strokeDasharray="3 3"
                  strokeOpacity={0.7}
                />
                <line
                  x1={0}
                  y1={yScale(focusedCoords.y)}
                  x2={xScale(focusedCoords.x)}
                  y2={yScale(focusedCoords.y)}
                  stroke={CATEGORY_CONFIG[focusedActor.category].color}
                  strokeWidth={1}
                  strokeDasharray="3 3"
                  strokeOpacity={0.7}
                />
                <g transform={`translate(${xScale(focusedCoords.x)}, ${innerHeight + 14})`}>
                  <rect
                    x={-16}
                    y={-9}
                    width={32}
                    height={18}
                    rx={4}
                    fill="#0B0E14"
                    stroke={CATEGORY_CONFIG[focusedActor.category].color}
                    strokeWidth={1}
                  />
                  <text
                    y={4}
                    textAnchor="middle"
                    className="fill-[#F4F1EA] font-mono text-[10px] font-semibold"
                  >
                    {focusedCoords.x.toFixed(1)}
                  </text>
                </g>
                <g transform={`translate(-18, ${yScale(focusedCoords.y)})`}>
                  <rect
                    x={-16}
                    y={-9}
                    width={32}
                    height={18}
                    rx={4}
                    fill="#0B0E14"
                    stroke={CATEGORY_CONFIG[focusedActor.category].color}
                    strokeWidth={1}
                  />
                  <text
                    y={4}
                    textAnchor="middle"
                    className="fill-[#F4F1EA] font-mono text-[10px] font-semibold"
                  >
                    {focusedCoords.y.toFixed(1)}
                  </text>
                </g>
              </g>
            )}

            {/* Actor Nodes */}
            {actors.map((actor) => {
              const isMatch = activeFilter === 'all' || actor.category === activeFilter;
              const isSelected = selectedActorId === actor.id;
              const isHovered = hoveredActorId === actor.id;
              const isHighlighted = isSelected || isHovered;
              const coords = getActorCoords(actor, year);
              const cx = xScale(coords.x);
              const cy = yScale(coords.y);
              const cat = CATEGORY_CONFIG[actor.category];
              const labelOffset = getLabelOffset(actor.labelPlacement, nodeRadius, isCompact);

              return (
                <motion.g
                  key={actor.id}
                  initial={false}
                  animate={{
                    x: cx,
                    y: cy,
                    opacity: isMatch ? 1 : 0.14,
                    scale: isHighlighted ? 1.08 : 1,
                  }}
                  transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                  style={{
                    cursor: isMatch ? 'pointer' : 'default',
                    pointerEvents: isMatch ? 'auto' : 'none',
                  }}
                  role="button"
                  tabIndex={isMatch ? 0 : -1}
                  aria-label={`${actor.name} (${year}): Kooperation ${coords.x} von 10, Menschenrechtsdruck ${coords.y} von 10. Dossier öffnen.`}
                  onClick={() => onSelectActor(actor)}
                  onMouseEnter={() => setHoveredActorId(actor.id)}
                  onMouseLeave={() => setHoveredActorId(null)}
                  onFocus={() => setHoveredActorId(actor.id)}
                  onBlur={() => setHoveredActorId(null)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectActor(actor);
                    }
                  }}
                >
                  <circle
                    r={nodeRadius + 7}
                    fill={cat.ringColor}
                    opacity={isHighlighted ? 1 : 0}
                  />
                  {isSelected && (
                    <circle
                      r={nodeRadius + 4}
                      fill="none"
                      stroke="#F4F1EA"
                      strokeWidth={1.5}
                    />
                  )}
                  <circle
                    r={nodeRadius}
                    fill={cat.color}
                    stroke="#0B0E14"
                    strokeWidth={2.2}
                  />
                  <text
                    y={3.5}
                    textAnchor="middle"
                    className="fill-[#0B0E14] font-mono text-[10px] font-bold tracking-tight"
                    pointerEvents="none"
                  >
                    {actor.isoCode}
                  </text>
                  <text
                    x={labelOffset.dx}
                    y={labelOffset.dy}
                    textAnchor={labelOffset.textAnchor}
                    pointerEvents="none"
                    style={{ paintOrder: 'stroke' }}
                    stroke="#111620"
                    strokeWidth={4}
                    strokeLinejoin="round"
                    className={`text-[12px] font-semibold tracking-tight sm:text-[13px] ${
                      isHighlighted ? 'fill-[#F4F1EA]' : 'fill-slate-200'
                    }`}
                  >
                    {isCompact ? actor.shortName : actor.name}
                  </text>
                </motion.g>
              );
            })}
          </g>
        </svg>

        {/* Floating Hover Tooltip (Desktop) */}
        {hoveredActor && hoveredCoords && hoveredPosition && !isCompact && (
          <div
            className="pointer-events-none absolute z-20 w-60 rounded-xl border border-[#2E384B] bg-[#0B0E14]/95 p-3 shadow-2xl backdrop-blur-md"
            style={{ left: hoveredPosition.left, top: hoveredPosition.top }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-serif text-base font-semibold text-[#F4F1EA]">
                {hoveredActor.name}
              </span>
              <span
                className={`rounded-full border px-2 py-0.5 font-mono text-[10px] ${
                  CATEGORY_CONFIG[hoveredActor.category].badgeClass
                }`}
              >
                {CATEGORY_CONFIG[hoveredActor.category].label}
              </span>
            </div>
            <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-slate-400">
              {hoveredActor.diplomaticStatus}
            </p>
            <div className="mt-2.5 flex items-center justify-between border-t border-[#232B3A] pt-2 font-mono text-[11px]">
              <span className="text-slate-300">
                Koop: <strong className="text-[#F4F1EA]">{hoveredCoords.x.toFixed(1)}</strong>
              </span>
              <span className="text-slate-300">
                MR: <strong className="text-[#F4F1EA]">{hoveredCoords.y.toFixed(1)}</strong>
              </span>
              <span className="text-sky-400">Dossier →</span>
            </div>
          </div>
        )}
      </div>

      {/* Quick-Select Strip for Touch & Rapid Switching */}
      <div className="border-t border-[#232B3A] bg-[#0E131C] px-4 py-3 sm:px-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[10px] tracking-[0.14em] text-slate-500 uppercase">
            Direktauswahl:
          </span>
          {visibleActors.map((actor) => {
            const isSelected = selectedActorId === actor.id;
            const cat = CATEGORY_CONFIG[actor.category];
            return (
              <button
                key={actor.id}
                type="button"
                onClick={() => onSelectActor(actor)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs transition-all ${
                  isSelected
                    ? 'border-[#F4F1EA]/70 bg-[#1B2333] text-[#F4F1EA]'
                    : 'border-[#232B3A] bg-[#111620] text-slate-300 hover:border-slate-500 hover:text-[#F4F1EA]'
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: cat.color }}
                />
                <span>{actor.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Integrated Source Caption */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#232B3A] bg-[#0B0E14]/60 px-5 py-2.5 font-mono text-[10.5px] text-slate-500 sm:px-6">
        <span>
          Quellen: Weltbank, SIGAR, International Crisis Group, UNHCR, nationale Außenministerien
        </span>
        <span>Skala 0–10 · Zeitvergleich 2021 vs. 2026</span>
      </div>
    </section>
  ));
};
