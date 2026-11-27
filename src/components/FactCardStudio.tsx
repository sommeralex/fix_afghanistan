'use client';

import { useMemo, useState } from 'react';
import { Check, Copy, Download, Maximize2, Sparkles, X } from 'lucide-react';
import type { Actor } from '@/types/actor';
import { useI18n } from '@/i18n/I18nProvider';

interface FactCardStudioProps {
  actors: Actor[];
  actorId: string;
  onActorChange: (actorId: string) => void;
}

const PRESETS = [
  { label: 'China vs. USA', actor: 'china', compare: 'usa' },
  { label: 'Russland vs. EU / DE', actor: 'russia', compare: 'eu-germany' },
  { label: 'Usbekistan vs. Pakistan', actor: 'uzbekistan', compare: 'pakistan' },
  { label: 'Iran vs. USA', actor: 'iran', compare: 'usa' },
];

export function FactCardStudio({
  actors,
  actorId,
  onActorChange,
}: FactCardStudioProps) {
  const { locale } = useI18n();
  const [mode, setMode] = useState<'compare' | 'single'>('compare');
  const [compareId, setCompareId] = useState<string>('usa');
  const [format, setFormat] = useState<'square' | 'story'>('square');
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const safeCompareId = useMemo(() => {
    if (mode === 'single') return 'none';
    if (compareId !== actorId) return compareId;
    return actors.find((a) => a.id !== actorId)?.id ?? 'none';
  }, [actorId, actors, compareId, mode]);

  const cardUrl = useMemo(() => {
    const params = new URLSearchParams({
      actor: actorId,
      format,
      lang: locale,
    });
    if (mode === 'compare' && safeCompareId !== 'none') {
      params.set('compare', safeCompareId);
    }
    return `/api/card?${params.toString()}`;
  }, [actorId, format, locale, mode, safeCompareId]);

  const handleDownload = async () => {
    try {
      setDownloading(true);
      const response = await fetch(cardUrl);
      if (!response.ok) return;
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = `afghanistan-fact-card-${actorId}${
        mode === 'compare' ? `-vs-${safeCompareId}` : ''
      }-${format}.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(objectUrl);
    } finally {
      setDownloading(false);
    }
  };

  const handleCopyLink = async () => {
    const absoluteUrl =
      typeof window !== 'undefined' ? `${window.location.origin}${cardUrl}` : cardUrl;
    await navigator.clipboard.writeText(absoluteUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return useI18n().localize((
    <section
      id="fact-cards"
      aria-label="Shareable Fact-Cards Studio"
      className="scroll-mt-16 border-b border-[#232B3A] pb-14"
    >
      <div className="mb-6">
        <span className="font-mono text-[10.5px] font-medium tracking-[0.16em] text-slate-400 uppercase">
          Modul 06 · Shareable Fact-Cards (Server-Side PNG via Vercel / next/og)
        </span>
        <h2 className="mt-1 font-serif text-2xl font-semibold text-[#F4F1EA] sm:text-3xl">
          Ländervergleiche &amp; PR-Realitäts-Check zum Teilen
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm text-slate-400">
          Optimiert für Smartphone-Feeds (1:1) und Storys (9:16): große Score-Zahlen und
          der direkte Kontrast zwischen offizieller PR-Behauptung und belegbarer Realität.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Controls */}
        <div className="space-y-5 rounded-2xl border border-[#232B3A] bg-[#111620] p-5 sm:p-6 lg:col-span-5">
          <div>
            <div className="flex items-center gap-1.5 font-mono text-[10.5px] text-slate-400 uppercase">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" />
              <span>Beliebte Vergleichs-Presets</span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setMode('compare');
                    onActorChange(preset.actor);
                    setCompareId(preset.compare);
                  }}
                  className="cursor-pointer rounded-lg border border-[#232B3A] bg-[#0B0E14] px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-slate-500 hover:text-[#F4F1EA]"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block font-mono text-[10.5px] text-slate-400 uppercase">
              Kartentyp
            </span>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setMode('compare')}
                className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  mode === 'compare'
                    ? 'border-[#F4F1EA]/60 bg-[#F4F1EA] text-[#0B0E14]'
                    : 'border-[#232B3A] bg-[#0B0E14] text-slate-300 hover:border-slate-500'
                }`}
              >
                Ländervergleich (VS)
              </button>
              <button
                type="button"
                onClick={() => setMode('single')}
                className={`cursor-pointer rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  mode === 'single'
                    ? 'border-[#F4F1EA]/60 bg-[#F4F1EA] text-[#0B0E14]'
                    : 'border-[#232B3A] bg-[#0B0E14] text-slate-300 hover:border-slate-500'
                }`}
              >
                Einzel-Dossier
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <label className="block">
              <span className="font-mono text-[10.5px] text-slate-400 uppercase">
                {mode === 'compare' ? 'Akteur A' : 'Akteur wählen'}
              </span>
              <select
                value={actorId}
                onChange={(e) => onActorChange(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#232B3A] bg-[#0B0E14] px-3 py-2.5 text-sm text-[#F4F1EA] outline-none focus:border-slate-400"
              >
                {actors.map((actor) => (
                  <option key={actor.id} value={actor.id}>
                    {actor.name}
                  </option>
                ))}
              </select>
            </label>

            {mode === 'compare' && (
              <label className="block">
                <span className="font-mono text-[10.5px] text-slate-400 uppercase">
                  Akteur B (Gegenüberstellung)
                </span>
                <select
                  value={safeCompareId}
                  onChange={(e) => setCompareId(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#232B3A] bg-[#0B0E14] px-3 py-2.5 text-sm text-[#F4F1EA] outline-none focus:border-slate-400"
                >
                  {actors
                    .filter((actor) => actor.id !== actorId)
                    .map((actor) => (
                      <option key={actor.id} value={actor.id}>
                        {actor.name}
                      </option>
                    ))}
                </select>
              </label>
            )}
          </div>

          <div>
            <span className="block font-mono text-[10.5px] text-slate-400 uppercase">
              Seitenverhältnis
            </span>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setFormat('square')}
                className={`cursor-pointer rounded-xl border px-3 py-2 font-mono text-xs font-medium transition ${
                  format === 'square'
                    ? 'border-sky-400/60 bg-sky-400/15 text-sky-200'
                    : 'border-[#232B3A] bg-[#0B0E14] text-slate-400 hover:text-slate-200'
                }`}
              >
                1:1 Feed (1080×1080)
              </button>
              <button
                type="button"
                onClick={() => setFormat('story')}
                className={`cursor-pointer rounded-xl border px-3 py-2 font-mono text-xs font-medium transition ${
                  format === 'story'
                    ? 'border-sky-400/60 bg-sky-400/15 text-sky-200'
                    : 'border-[#232B3A] bg-[#0B0E14] text-slate-400 hover:text-slate-200'
                }`}
              >
                9:16 Story (1080×1920)
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-2.5 border-t border-[#232B3A] pt-4 sm:flex-row">
            <button
              type="button"
              onClick={handleDownload}
              disabled={downloading}
              className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#F4F1EA] px-4 py-2.5 text-xs font-semibold text-[#0B0E14] transition hover:bg-white disabled:opacity-60"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{downloading ? 'Wird geladen…' : 'Als PNG herunterladen'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#232B3A] bg-[#0B0E14] px-4 py-2.5 text-xs font-medium text-slate-200 transition hover:border-slate-500"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Link kopiert</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Bild-URL</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Enlarged Live Server-Rendered Card Preview */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[#232B3A] bg-[#0D111A] p-4 sm:p-5 lg:col-span-7">
          <div className="mb-3 flex w-full items-center justify-between gap-2 font-mono text-[10.5px] text-slate-400">
            <span>LIVE-VORSCHAU ({format === 'square' ? '1:1 FEED' : '9:16 STORY'})</span>
            <button
              type="button"
              onClick={() => setZoomed(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#232B3A] bg-[#111620] px-2.5 py-1 text-[10.5px] text-slate-200 transition hover:border-slate-500"
            >
              <Maximize2 className="h-3 w-3" />
              <span>Vollbild-Ansicht</span>
            </button>
          </div>

          <div
            onClick={() => setZoomed(true)}
            className={`cursor-zoom-in overflow-hidden rounded-xl border border-[#2E384B] bg-[#0B0E14] shadow-2xl transition hover:border-slate-400 ${
              format === 'square'
                ? 'aspect-square w-full max-w-[600px]'
                : 'aspect-[9/16] h-[600px]'
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={cardUrl}
              src={cardUrl}
              alt={`Shareable Fact-Card für ${actorId}`}
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {zoomed && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Fact-Card Vollbild-Vorschau"
          onClick={() => setZoomed(false)}
        >
          <button
            type="button"
            onClick={() => setZoomed(false)}
            aria-label="Vollbild schließen"
            className="fixed top-4 right-4 cursor-pointer rounded-full border border-[#2E384B] bg-[#111620] p-2.5 text-[#F4F1EA] hover:bg-[#1B2333]"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="max-h-[92vh] max-w-[92vw] overflow-hidden rounded-2xl border border-[#2E384B] bg-[#0B0E14] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cardUrl}
              alt={`Vollbild Fact-Card für ${actorId}`}
              className="max-h-[90vh] w-auto object-contain"
            />
          </div>
        </div>
      )}
    </section>
  ));
}
