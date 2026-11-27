'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, EyeOff, Home, Lock, ShieldAlert, Users } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';

interface Mechanism {
  id: string;
  tag: string;
  title: string;
  headline: string;
  detail: string;
  isResistance?: boolean;
}

const MECHANISMS: Mechanism[] = [
  {
    id: 'mahram',
    tag: 'Mechanismus 01 · Sippenhaft',
    title: 'Das Mahram-System & Schutzangst der Mütter',
    headline: 'Regeldruck nach innen, um die Familie zu schützen',
    detail:
      'Frauen dürfen ohne männlichen Vormund (Mahram) oft weder reisen noch Kliniken aufsuchen. Verstößt eine Tochter gegen Kleider- oder Ausgangsdekrete, werden nicht nur sie, sondern Vater, Brüder oder die gesamte Familie verhaftet und misshandelt. Viele Mütter setzen Restriktionen zu Hause durch, um ihre Töchter und Söhne vor Repression zu bewahren – nicht aus Zustimmung.',
  },
  {
    id: 'poverty-trap',
    tag: 'Mechanismus 02 · Existenznot',
    title: 'Ökonomische Falle & Not-Heirat',
    headline: 'Wenn Bildung fehlt, bleibt nur Überlebens-Anpassung',
    detail:
      'Durch das Arbeitsverbot bricht das Haushaltseinkommen vieler Familien – besonders von Witwen – komplett weg. UN-Berichte dokumentieren infolgedessen einen Anstieg von Kinder- und Frühverheiratungen sowie sozialer Anpassung, weil Mütter ohne eigene Einkommensquelle keine sichere Alternative für ihre Töchter sehen.',
  },
  {
    id: 'isolation',
    tag: 'Mechanismus 03 · Raumverlust',
    title: 'Physische Isolation im Haus',
    headline: '1–2× pro Monat vor der Tür',
    detail:
      'Laut UN-Women-Erhebungen verlässt ein großer Teil der befragten Frauen das eigene Haus nur noch ein- bis zweimal im Monat. Parks, Bäder, Universitäten und Arbeitsplätze sind gesperrt. Ohne öffentlichen Begegnungsraum wird kollektive Organisation systematisch unterbunden.',
  },
  {
    id: 'norms',
    tag: 'Mechanismus 04 · Geprägte Normen',
    title: 'Verinnerlichte Hierarchien in abgeschotteten Regionen',
    headline: 'Kein einheitliches Bild, aber klar eine Minderheit',
    detail:
      'In stark isolierten, extrem konservativen Haushalten gibt es tatsächlich Frauen und ältere Mütter, die patriarchale Rollenbilder selbst verinnerlicht haben und an Schwiegertöchter oder Töchter weitergeben. Umfragen belegen jedoch eindeutig: Selbst auf dem Land sind 95 % der Frauen gegen Schulverbote.',
  },
  {
    id: 'resistance',
    tag: 'Gegenpol · Stiller Widerstand',
    title: 'Untergrundschulen, Heimklassen & digitale Netzwerke',
    headline: 'Mütter & Lehrerinnen riskieren täglich ihre Freiheit',
    detail:
      'Trotz Hausdurchsuchungen organisieren Tausende Mütter, Lehrerinnen und Schwestern geheime Wohnzimmer-Schulen, verdeckte Handwerks-Kooperativen und digitale Lernzirkel. Was von außen wie Schweigen wirkt, ist oft ein vorsichtiger Überlebens- und Widerstandsmodus.',
    isResistance: true,
  },
];

const SUPPORT_BARS = [
  { label: 'Städtische Bevölkerung für Mädchenbildung', value: 95, color: '#38BDF8', note: 'UN Women' },
  { label: 'Frauen auf dem Land für Mädchenbildung', value: 95, color: '#34D399', note: 'UN Women' },
  { label: 'Männer auf dem Land für Mädchenbildung', value: 87, color: '#F59E0B', note: 'UN Women' },
  { label: 'Politische Mitsprache von Frauen im Regime', value: 0, color: '#EF4444', note: 'Faktisch 0 %' },
];

export function WomenReality() {
  const [activeId, setActiveId] = useState<string>('mahram');
  const activeMechanism = MECHANISMS.find((m) => m.id === activeId) ?? MECHANISMS[0];

  const renderIcon = (id: string) => {
    switch (id) {
      case 'mahram':
        return <ShieldAlert className="h-4 w-4 text-amber-400" />;
      case 'poverty-trap':
        return <Lock className="h-4 w-4 text-red-400" />;
      case 'isolation':
        return <EyeOff className="h-4 w-4 text-sky-400" />;
      case 'norms':
        return <Users className="h-4 w-4 text-slate-300" />;
      default:
        return <BookOpen className="h-4 w-4 text-emerald-400" />;
    }
  };

  return useI18n().localize((
    <section
      id="frauen"
      aria-label="Frauen & Mütter: Zwang, Überleben und stiller Widerstand"
      className="scroll-mt-16 border-b border-[#232B3A] pb-14"
    >
      <div className="mb-6">
        <span className="font-mono text-[10.5px] font-medium tracking-[0.16em] text-slate-400 uppercase">
          Modul 05 · Zwang, Überleben &amp; stiller Widerstand
        </span>
        <h2 className="mt-1 font-serif text-2xl font-semibold text-[#F4F1EA] sm:text-3xl">
          Warum wirken manche Frauen angepasst – oder werden alle gezwungen?
        </h2>
        <p className="mt-1.5 max-w-3xl text-sm text-slate-400">
          Die Zahlen widerlegen das Klischee einer „kulturell gewollten“ Unterdrückung:
          Fast die gesamte Bevölkerung unterstützt Mädchenbildung. Warum Anpassung
          innerhalb von Familien oft aus Schutzangst geschieht – und wo Frauen
          trotzdem widerstehen.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Empirical Opinion vs Power */}
        <div className="rounded-2xl border border-[#232B3A] bg-[#111620] p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10.5px] font-medium tracking-[0.12em] text-slate-400 uppercase">
              Empirischer Befund · Stadt &amp; Land
            </span>
            <span className="font-mono text-[10.5px] text-slate-500">Quelle: UN Women</span>
          </div>
          <h3 className="mt-1.5 font-serif text-xl font-semibold text-[#F4F1EA]">
            Zustimmung zu Mädchenbildung vs. reale Macht
          </h3>

          <div className="mt-5 space-y-4">
            {SUPPORT_BARS.map((bar) => (
              <div key={bar.label}>
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="text-slate-300">{bar.label}</span>
                  <span
                    className="shrink-0 font-mono text-sm font-bold"
                    style={{ color: bar.color }}
                  >
                    {bar.value} %
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#232B3A]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.max(2, bar.value)}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, ease: 'easeOut' }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: bar.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-[#232B3A] bg-[#0B0E14] p-4">
            <div className="flex items-center gap-2 font-mono text-[10.5px] text-emerald-300 uppercase">
              <Home className="h-3.5 w-3.5" />
              <span>Kernaussage</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              Auch in ländlichen Provinzen lehnen <strong>95 % der Frauen</strong> das
              Bildungsverbot ab. Dass Mütter Regeln gegenüber Töchtern durchsetzen, ist
              fast überall kein Ausdruck von Zustimmung, sondern eine Reaktion auf{' '}
              <strong>Sippenhaft und Existenzangst</strong>.
            </p>
          </div>
        </div>

        {/* Right: Interactive Mechanisms + Resistance */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#232B3A] bg-[#111620] p-5 sm:p-6 lg:col-span-7">
          <div>
            <span className="font-mono text-[10.5px] font-medium tracking-[0.12em] text-slate-400 uppercase">
              5 Ebenen verstehen (klicken für Detail)
            </span>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {MECHANISMS.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-left transition-all ${
                      item.isResistance ? 'sm:col-span-2' : ''
                    } ${
                      isActive
                        ? item.isResistance
                          ? 'border-emerald-400/60 bg-emerald-500/10'
                          : 'border-[#F4F1EA]/60 bg-[#161D2B]'
                        : 'border-[#232B3A] bg-[#0B0E14]/70 hover:border-slate-500'
                    }`}
                  >
                    <div className="mt-0.5 shrink-0">{renderIcon(item.id)}</div>
                    <div>
                      <span className="block font-mono text-[10px] text-slate-400 uppercase">
                        {item.tag}
                      </span>
                      <span className="mt-0.5 block text-xs font-semibold text-[#F4F1EA]">
                        {item.title}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Detail Readout */}
          <div
            className={`mt-5 rounded-xl border p-5 ${
              activeMechanism.isResistance
                ? 'border-emerald-400/35 bg-emerald-500/5'
                : 'border-[#232B3A] bg-[#0B0E14]'
            }`}
          >
            <div className="flex items-center gap-2 font-mono text-[10.5px] text-slate-400 uppercase">
              {renderIcon(activeMechanism.id)}
              <span>{activeMechanism.tag}</span>
            </div>
            <h4 className="mt-2 font-serif text-xl font-semibold text-[#F4F1EA]">
              {activeMechanism.headline}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {activeMechanism.detail}
            </p>
          </div>
        </div>
      </div>
    </section>
  ));
}
