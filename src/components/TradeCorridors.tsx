'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Anchor, ArrowRight, Ban, MapPin, Package } from 'lucide-react';
import type { CorridorId, TradeCorridor } from '@/types/actor';
import { useI18n } from '@/i18n/I18nProvider';

interface TradeCorridorsProps {
  corridors: TradeCorridor[];
}

export function TradeCorridors({ corridors }: TradeCorridorsProps) {
  const [period, setPeriod] = useState<'before' | 'current'>('current');
  const [selectedId, setSelectedId] = useState<CorridorId>('central-asia');

  const activeCorridor =
    corridors.find((c) => c.id === selectedId) ?? corridors[0];

  const getShare = (c: TradeCorridor) =>
    period === 'before' ? c.shareBefore : c.shareCurrent;

  const centralAsia = corridors.find((c) => c.id === 'central-asia')!;
  const iran = corridors.find((c) => c.id === 'iran')!;
  const pakistan = corridors.find((c) => c.id === 'pakistan')!;

  const caShare = getShare(centralAsia);
  const irShare = getShare(iran);
  const pkShare = getShare(pakistan);

  const caWidth = Math.max(4, caShare * 0.65);
  const irWidth = Math.max(4, irShare * 0.65);
  const pkWidth = Math.max(4, pkShare * 0.65);

  return useI18n().localize((
    <section
      id="korridore"
      aria-label="Follow the Money: Handelskorridore"
      className="scroll-mt-16 border-b border-[#232B3A] pb-14"
    >
      {/* Header + Period Toggle */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-mono text-[10.5px] font-medium tracking-[0.16em] text-slate-400 uppercase">
            Modul 03 · „Follow the Money“
          </span>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-[#F4F1EA] sm:text-3xl">
            Der Korridor-Bruch: Wie Zentralasien und der Iran Pakistan verdrängten
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-400">
            Während westliche Finanzsanktionen greifen, sichern neue Nord- und Westrouten
            ~94 % der afghanischen Importe ab. Pakistans historisches Transitmonopol ist
            im Konflikt mit Kabul kollabiert.
          </p>
        </div>

        <div
          role="group"
          aria-label="Handelszeitraum wählen"
          className="inline-flex shrink-0 rounded-full border border-[#232B3A] bg-[#111620] p-1"
        >
          <button
            type="button"
            onClick={() => setPeriod('before')}
            className={`cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-all ${
              period === 'before'
                ? 'bg-[#F4F1EA] text-[#0B0E14]'
                : 'text-slate-400 hover:text-[#F4F1EA]'
            }`}
          >
            Vor 2025
          </button>
          <button
            type="button"
            onClick={() => setPeriod('current')}
            className={`cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs font-medium transition-all ${
              period === 'current'
                ? 'bg-[#F4F1EA] text-[#0B0E14]'
                : 'text-slate-400 hover:text-[#F4F1EA]'
            }`}
          >
            2025 / 2026
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Stylized SVG Flow Diagram */}
        <div className="overflow-hidden rounded-2xl border border-[#232B3A] bg-[#111620] shadow-xl lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#232B3A] px-5 py-3.5">
            <span className="font-mono text-[11px] font-medium text-slate-300 uppercase">
              Import-Transitströme nach Afghanistan
            </span>
            <span className="rounded border border-[#2E384B] bg-[#0B0E14] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-amber-300">
              {period === 'before' ? 'HISTORISCH (VOR 2025)' : 'AKTUELL (2025/2026)'}
            </span>
          </div>

          <div className="p-4 sm:p-5">
            <svg
              viewBox="0 0 640 380"
              className="w-full overflow-visible"
              role="img"
              aria-label="Schematischer Vergleich der Handelskorridore nach Afghanistan"
            >
              <defs>
                <radialGradient id="afg-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#F4F1EA" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#F4F1EA" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Western Sanctions Barrier (Left Edge) */}
              <g>
                <line
                  x1="78"
                  y1="38"
                  x2="78"
                  y2="340"
                  stroke="#38BDF8"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                  strokeOpacity="0.45"
                />
                <rect
                  x="14"
                  y="148"
                  width="128"
                  height="84"
                  rx="10"
                  fill="#0B0E14"
                  stroke="#38BDF8"
                  strokeOpacity="0.35"
                />
                <text
                  x="78"
                  y="174"
                  textAnchor="middle"
                  className="fill-sky-300 font-mono text-[9.5px] font-semibold uppercase"
                >
                  Westliche
                </text>
                <text
                  x="78"
                  y="189"
                  textAnchor="middle"
                  className="fill-sky-300 font-mono text-[9.5px] font-semibold uppercase"
                >
                  Sanktionsmauer
                </text>
                <text
                  x="78"
                  y="211"
                  textAnchor="middle"
                  className="fill-slate-400 text-[9.5px]"
                >
                  Finanzsystem blockiert,
                </text>
                <text
                  x="78"
                  y="223"
                  textAnchor="middle"
                  className="fill-slate-400 text-[9.5px]"
                >
                  aber physischer Bypass
                </text>
              </g>

              {/* Corridor 1: Central Asia (Top -> Center) */}
              <motion.path
                d="M 380 56 C 380 120, 380 125, 380 158"
                fill="none"
                stroke={centralAsia.color}
                strokeLinecap="round"
                animate={{
                  strokeWidth: caWidth,
                  strokeOpacity: selectedId === 'central-asia' ? 0.92 : 0.65,
                }}
                transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                className="cursor-pointer"
                onClick={() => setSelectedId('central-asia')}
              />

              {/* Corridor 2: Iran (Bottom-Left -> Center) */}
              <motion.path
                d="M 190 250 C 260 245, 290 212, 332 200"
                fill="none"
                stroke={iran.color}
                strokeLinecap="round"
                animate={{
                  strokeWidth: irWidth,
                  strokeOpacity: selectedId === 'iran' ? 0.92 : 0.65,
                }}
                transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                className="cursor-pointer"
                onClick={() => setSelectedId('iran')}
              />

              {/* Corridor 3: Pakistan (Bottom-Right -> Center) */}
              <motion.path
                d="M 548 318 C 482 288, 456 245, 424 214"
                fill="none"
                stroke={pakistan.color}
                strokeLinecap="round"
                animate={{
                  strokeWidth: pkWidth,
                  strokeOpacity:
                    period === 'current'
                      ? 0.45
                      : selectedId === 'pakistan'
                        ? 0.92
                        : 0.7,
                }}
                transition={{ type: 'spring', stiffness: 220, damping: 26 }}
                className="cursor-pointer"
                onClick={() => setSelectedId('pakistan')}
              />

              {/* Center Hub: Afghanistan */}
              <circle cx="380" cy="195" r="78" fill="url(#afg-glow)" />
              <g>
                <rect
                  x="312"
                  y="162"
                  width="136"
                  height="66"
                  rx="14"
                  fill="#0B0E14"
                  stroke="#F4F1EA"
                  strokeWidth="1.75"
                />
                <text
                  x="380"
                  y="191"
                  textAnchor="middle"
                  className="fill-[#F4F1EA] font-serif text-[17px] font-semibold"
                >
                  Afghanistan
                </text>
                <text
                  x="380"
                  y="211"
                  textAnchor="middle"
                  className="fill-slate-400 font-mono text-[10px]"
                >
                  {period === 'current'
                    ? '94 % Nord & West'
                    : '58 % über Pakistan'}
                </text>
              </g>

              {/* Node: Central Asia */}
              <g
                className="cursor-pointer"
                onClick={() => setSelectedId('central-asia')}
              >
                <rect
                  x="278"
                  y="14"
                  width="204"
                  height="46"
                  rx="10"
                  fill="#0B0E14"
                  stroke={centralAsia.color}
                  strokeWidth={selectedId === 'central-asia' ? 2 : 1}
                />
                <text
                  x="294"
                  y="34"
                  className="fill-[#F4F1EA] text-[12px] font-semibold"
                >
                  Zentralasien (UZ / TM / KZ)
                </text>
                <text
                  x="294"
                  y="49"
                  className="fill-slate-400 font-mono text-[10px]"
                >
                  Termez · Hairatan
                </text>
                <text
                  x="468"
                  y="42"
                  textAnchor="end"
                  className="fill-amber-400 font-mono text-[17px] font-bold"
                >
                  {caShare}%
                </text>
              </g>

              {/* Node: Iran */}
              <g className="cursor-pointer" onClick={() => setSelectedId('iran')}>
                <rect
                  x="110"
                  y="258"
                  width="196"
                  height="48"
                  rx="10"
                  fill="#0B0E14"
                  stroke={iran.color}
                  strokeWidth={selectedId === 'iran' ? 2 : 1}
                />
                <text
                  x="124"
                  y="279"
                  className="fill-[#F4F1EA] text-[12px] font-semibold"
                >
                  Iran &amp; Tschabahar
                </text>
                <text
                  x="124"
                  y="294"
                  className="fill-slate-400 font-mono text-[10px]"
                >
                  Khaf–Herat · Golf von Oman
                </text>
                <text
                  x="294"
                  y="288"
                  textAnchor="end"
                  className="fill-red-400 font-mono text-[17px] font-bold"
                >
                  {irShare}%
                </text>
              </g>

              {/* Node: Pakistan */}
              <g className="cursor-pointer" onClick={() => setSelectedId('pakistan')}>
                <rect
                  x="418"
                  y="314"
                  width="208"
                  height="48"
                  rx="10"
                  fill="#0B0E14"
                  stroke={pakistan.color}
                  strokeWidth={selectedId === 'pakistan' ? 2 : 1}
                />
                <text
                  x="432"
                  y="335"
                  className="fill-[#F4F1EA] text-[12px] font-semibold"
                >
                  Pakistan-Transitachse
                </text>
                <text
                  x="432"
                  y="350"
                  className="fill-slate-400 font-mono text-[10px]"
                >
                  {period === 'current'
                    ? 'Torkham / Chaman blockiert'
                    : 'Karatschi · Torkham'}
                </text>
                <text
                  x="612"
                  y="344"
                  textAnchor="end"
                  className="fill-slate-300 font-mono text-[17px] font-bold"
                >
                  {pkShare}%
                </text>
              </g>
            </svg>

            {/* Proportional Comparison Bars */}
            <div className="mt-2 space-y-2.5 border-t border-[#232B3A] pt-4">
              {corridors.map((c) => {
                const share = getShare(c);
                const isSelected = c.id === selectedId;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedId(c.id)}
                    className={`w-full cursor-pointer rounded-xl border p-3 text-left transition-all ${
                      isSelected
                        ? 'border-[#F4F1EA]/50 bg-[#161D2B]'
                        : 'border-[#232B3A] bg-[#0B0E14]/60 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#F4F1EA]">{c.name}</span>
                      <div className="flex items-center gap-2 font-mono">
                        <span className="text-[11px] text-slate-500">
                          {period === 'current'
                            ? `Vorher ${c.shareBefore}%`
                            : `Heute ${c.shareCurrent}%`}
                        </span>
                        <span className="font-bold text-[#F4F1EA]">{share} %</span>
                      </div>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#232B3A]">
                      <motion.div
                        initial={false}
                        animate={{ width: `${share}%` }}
                        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: c.color }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Corridor Dossier Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#232B3A] bg-[#111620] p-6 shadow-xl lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-2 rounded-full border border-[#232B3A] bg-[#0B0E14] px-3 py-1 font-mono text-[10.5px] text-slate-300"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: activeCorridor.color }}
                />
                {activeCorridor.regionLabel}
              </span>
              <span className="font-mono text-xs font-semibold text-[#F4F1EA]">
                {activeCorridor.shareBefore}% → {activeCorridor.shareCurrent}%
              </span>
            </div>

            <h3 className="mt-4 font-serif text-2xl font-semibold text-[#F4F1EA]">
              {activeCorridor.name}
            </h3>
            <p className="mt-1 font-mono text-xs text-slate-400">
              {activeCorridor.shareNote}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {activeCorridor.geopoliticalTakeaway}
            </p>

            <div className="mt-5 space-y-4 border-t border-[#232B3A] pt-4">
              <div>
                <div className="flex items-center gap-1.5 font-mono text-[10.5px] text-slate-400 uppercase">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Schlüsselknoten</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {activeCorridor.hubs.map((hub) => (
                    <span
                      key={hub}
                      className="rounded-lg border border-[#232B3A] bg-[#0B0E14] px-2.5 py-1 text-xs text-slate-200"
                    >
                      {hub}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 font-mono text-[10.5px] text-slate-400 uppercase">
                  <Package className="h-3.5 w-3.5" />
                  <span>Gehandelte Güter</span>
                </div>
                <ul className="mt-2 space-y-1 text-xs text-slate-300">
                  {activeCorridor.commodities.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#232B3A] bg-[#0B0E14]/70 p-3.5">
                <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-400 uppercase">
                  {activeCorridor.id === 'pakistan' ? (
                    <Ban className="h-3.5 w-3.5 text-slate-400" />
                  ) : (
                    <Anchor className="h-3.5 w-3.5 text-amber-400" />
                  )}
                  <span>Strategisches Schlüsselprojekt</span>
                </div>
                <p className="mt-1 text-xs font-medium text-[#F4F1EA]">
                  {activeCorridor.keyProject}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[#232B3A] pt-3 font-mono text-[10.5px] text-slate-500">
            <span>Quelle: {activeCorridor.source}</span>
            <a
              href="#fact-cards"
              className="inline-flex items-center gap-1 text-sky-400 hover:underline"
            >
              <span>Shareable Cards</span>
              <ArrowRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>
    </section>
  ));
}
