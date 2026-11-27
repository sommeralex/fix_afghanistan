import { readFile } from 'node:fs/promises';
import { ImageResponse } from 'next/og';
import type { NextRequest } from 'next/server';
import rawActors from '@data/actors.json';
import type { Actor, ActorCategory } from '@/types/actor';
import { localizeNode } from '@/i18n/localize';
import { isLocale, RTL_LOCALES, translateText } from '@/i18n/translations';
import type { Locale } from '@/i18n/translations';

const ACTORS = rawActors as Actor[];
const arabicRegularFontData = readFile(
  new URL('./assets/NotoSansArabic-Regular.ttf', import.meta.url),
).then((data) => new Uint8Array(data).buffer);
const arabicBoldFontData = readFile(
  new URL('./assets/NotoSansArabic-Bold.ttf', import.meta.url),
).then((data) => new Uint8Array(data).buffer);

function translateActor(actor: Actor, locale: Locale): Actor {
  const t = (text: string) => translateText(text, locale);
  return {
    ...actor,
    name: t(actor.name),
    shortName: t(actor.shortName),
    diplomaticStatus: t(actor.diplomaticStatus),
    summary: t(actor.summary),
    keyInterests: actor.keyInterests.map(t),
    hardFacts: actor.hardFacts.map((fact) => ({
      ...fact,
      year: t(fact.year),
      text: t(fact.text),
      source: fact.source ? t(fact.source) : undefined,
    })),
    contradiction: t(actor.contradiction),
    prClaim: t(actor.prClaim),
    hardReality: t(actor.hardReality),
  };
}

const CATEGORY_META: Record<ActorCategory, { label: string; color: string }> = {
  neighbor: { label: 'NACHBAR', color: '#F59E0B' },
  power: { label: 'GROSSMACHT', color: '#EF4444' },
  west: { label: 'WESTEN', color: '#38BDF8' },
};

function ScoreBlock({
  label,
  value,
  color,
  large,
}: {
  label: string;
  value: number;
  color: string;
  large?: boolean;
}) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        flex: 1,
        backgroundColor: '#0B0E14',
        border: '1px solid #232B3A',
        borderRadius: 16,
        padding: large ? '20px 22px' : '14px 16px',
      }}
    >
      <span
        style={{
          fontSize: large ? 16 : 14,
          fontWeight: 700,
          letterSpacing: 1.5,
          color: '#94A3B8',
          marginBottom: 6,
        }}
      >
        {label}
      </span>
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          marginBottom: 10,
        }}
      >
        <span
          style={{
            fontSize: large ? 60 : 48,
            fontWeight: 800,
            color: '#F4F1EA',
            lineHeight: 1,
          }}
        >
          {value.toFixed(1)}
        </span>
        <span style={{ fontSize: large ? 22 : 18, color: '#64748B', marginLeft: 6 }}>
          / 10
        </span>
      </div>
      <div
        style={{
          display: 'flex',
          width: '100%',
          height: large ? 14 : 12,
          borderRadius: 999,
          backgroundColor: '#1E2636',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            display: 'flex',
            width: `${Math.max(6, Math.min(100, value * 10))}%`,
            height: '100%',
            backgroundColor: color,
            borderRadius: 999,
          }}
        />
      </div>
    </div>
  );
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const actorId = searchParams.get('actor') ?? 'china';
  const compareParam = searchParams.get('compare');
  const format = searchParams.get('format') === 'story' ? 'story' : 'square';
  const requestedLocale = searchParams.get('lang');
  const locale: Locale = isLocale(requestedLocale) ? requestedLocale : 'de';
  const t = (text: string) => translateText(text, locale);

  const rawPrimary = ACTORS.find((a) => a.id === actorId) ?? ACTORS[1];
  const rawSecondary =
    compareParam && compareParam !== 'none' && compareParam !== rawPrimary.id
      ? ACTORS.find((a) => a.id === compareParam) ?? null
      : null;
  const primary = translateActor(rawPrimary, locale);
  const secondary = rawSecondary ? translateActor(rawSecondary, locale) : null;

  const isStory = format === 'story';
  const width = 1080;
  const height = isStory ? 1920 : 1080;

  const primaryMeta = {
    ...CATEGORY_META[primary.category],
    label: t(CATEGORY_META[primary.category].label),
  };
  const secondaryMeta = secondary
    ? {
        ...CATEGORY_META[secondary.category],
        label: t(CATEGORY_META[secondary.category].label),
      }
    : null;

  return new ImageResponse(
    localizeNode((
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
          height: '100%',
          backgroundColor: '#0B0E14',
          color: '#F4F1EA',
          padding: isStory ? '64px 56px' : '44px 48px',
        }}
      >
        {/* Top Masthead */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '2px solid #232B3A',
            paddingBottom: 18,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                backgroundColor: '#EF4444',
                marginRight: 12,
              }}
            />
            <span
              style={{
                fontSize: 20,
                letterSpacing: 2.5,
                color: '#CBD5E1',
                fontWeight: 700,
              }}
            >
              AFGHANISTAN &amp; DIE NACHBARN
            </span>
          </div>
          <span
            style={{
              fontSize: 18,
              color: '#94A3B8',
              fontWeight: 700,
              border: '1px solid #2E384B',
              borderRadius: 999,
              padding: '4px 14px',
            }}
          >
            STAND 2026
          </span>
        </div>

        {/* Center Content */}
        {secondary && secondaryMeta ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              flexGrow: 1,
              justifyContent: 'center',
              paddingTop: isStory ? 34 : 18,
              paddingBottom: isStory ? 34 : 18,
            }}
          >
            <span
              style={{
                fontSize: isStory ? 22 : 18,
                color: '#94A3B8',
                letterSpacing: 2,
                fontWeight: 700,
                marginBottom: 8,
              }}
            >
              PR-BEHAUPTUNG VS. REALITÄT · LÄNDERVERGLEICH
            </span>
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                fontSize: isStory ? 66 : 54,
                fontWeight: 800,
                marginBottom: isStory ? 36 : 24,
              }}
            >
              <span style={{ color: primaryMeta.color }}>{primary.name}</span>
              <span
                style={{
                  color: '#64748B',
                  marginLeft: 18,
                  marginRight: 18,
                  fontSize: isStory ? 40 : 34,
                }}
              >
                vs.
              </span>
              <span style={{ color: secondaryMeta.color }}>{secondary.name}</span>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: isStory ? 'column' : 'row',
                justifyContent: 'space-between',
                width: '100%',
              }}
            >
              {[
                {
                  item: primary,
                  meta: primaryMeta,
                  marginRight: isStory ? 0 : 22,
                  marginBottom: isStory ? 26 : 0,
                },
                {
                  item: secondary,
                  meta: secondaryMeta,
                  marginRight: 0,
                  marginBottom: 0,
                },
              ].map(({ item, meta, marginRight, marginBottom }) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    flex: 1,
                    backgroundColor: '#111620',
                    border: '2px solid #232B3A',
                    borderRadius: 24,
                    padding: isStory ? '32px 30px' : '26px 24px',
                    marginRight,
                    marginBottom,
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 18,
                      }}
                    >
                      <span
                        style={{
                          fontSize: isStory ? 38 : 32,
                          fontWeight: 800,
                          color: '#F4F1EA',
                        }}
                      >
                        {item.name}
                      </span>
                      <span
                        style={{
                          fontSize: 15,
                          fontWeight: 800,
                          color: meta.color,
                          border: `2px solid ${meta.color}`,
                          borderRadius: 999,
                          padding: '4px 14px',
                        }}
                      >
                        {meta.label}
                      </span>
                    </div>

                    {/* Giant Side-by-Side Scores */}
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        width: '100%',
                        marginBottom: 20,
                      }}
                    >
                      <div style={{ display: 'flex', flex: 1, marginRight: 12 }}>
                        <ScoreBlock
                          label="KOOP"
                          value={item.cooperationScore}
                          color={meta.color}
                        />
                      </div>
                      <div style={{ display: 'flex', flex: 1 }}>
                        <ScoreBlock
                          label="MR-DRUCK"
                          value={item.humanRightsScore}
                          color="#38BDF8"
                        />
                      </div>
                    </div>
                  </div>

                  {/* PR Claim vs Hard Reality */}
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      borderLeft: `5px solid ${meta.color}`,
                      backgroundColor: '#0B0E14',
                      borderRadius: 14,
                      padding: isStory ? '20px 22px' : '16px 18px',
                    }}
                  >
                    <span
                      style={{
                        fontSize: isStory ? 20 : 17,
                        color: '#94A3B8',
                        marginBottom: 10,
                        lineHeight: 1.35,
                      }}
                    >
                      PR: {item.prClaim}
                    </span>
                    <span
                      style={{
                        fontSize: isStory ? 25 : 21,
                        fontWeight: 700,
                        color: '#F4F1EA',
                        lineHeight: 1.35,
                      }}
                    >
                      Realität: {item.hardReality}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              flexGrow: 1,
              justifyContent: 'center',
              paddingTop: isStory ? 44 : 20,
              paddingBottom: isStory ? 44 : 20,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: 20 }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 84,
                  height: 84,
                  borderRadius: 20,
                  backgroundColor: primaryMeta.color,
                  color: '#0B0E14',
                  fontSize: 32,
                  fontWeight: 800,
                  marginRight: 22,
                }}
              >
                {primary.isoCode}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span
                  style={{
                    fontSize: 18,
                    fontWeight: 800,
                    color: primaryMeta.color,
                    letterSpacing: 2,
                  }}
                >
                  {primaryMeta.label} · DOSSIER
                </span>
                <span style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05 }}>
                  {primary.name}
                </span>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                fontSize: isStory ? 28 : 24,
                color: '#CBD5E1',
                marginBottom: 28,
                lineHeight: 1.35,
              }}
            >
              {primary.diplomaticStatus}
            </div>

            {/* Giant Side-by-Side Score Blocks */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                width: '100%',
                marginBottom: 28,
              }}
            >
              <div style={{ display: 'flex', flex: 1, marginRight: 20 }}>
                <ScoreBlock
                  label="TALIBAN-KOOPERATION"
                  value={primary.cooperationScore}
                  color={primaryMeta.color}
                  large
                />
              </div>
              <div style={{ display: 'flex', flex: 1 }}>
                <ScoreBlock
                  label="MENSCHENRECHTSDRUCK"
                  value={primary.humanRightsScore}
                  color="#38BDF8"
                  large
                />
              </div>
            </div>

            {/* PR vs Reality Box */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                borderLeft: `8px solid ${primaryMeta.color}`,
                backgroundColor: '#111620',
                borderRadius: 20,
                padding: isStory ? '34px 32px' : '26px 28px',
                marginBottom: isStory ? 28 : 0,
              }}
            >
              <span
                style={{
                  fontSize: isStory ? 24 : 20,
                  color: '#94A3B8',
                  marginBottom: 14,
                  lineHeight: 1.35,
                }}
              >
                PR-Behauptung: {primary.prClaim}
              </span>
              <span
                style={{
                  fontSize: isStory ? 34 : 28,
                  fontWeight: 800,
                  lineHeight: 1.32,
                  color: '#F4F1EA',
                }}
              >
                Realität: {primary.hardReality}
              </span>
            </div>

            {isStory && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  backgroundColor: '#111620',
                  border: '2px solid #232B3A',
                  borderRadius: 20,
                  padding: '28px 30px',
                }}
              >
                <span
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    letterSpacing: 2,
                    color: '#94A3B8',
                    marginBottom: 10,
                  }}
                >
                  PRIMÄRINTERESSEN
                </span>
                <span style={{ fontSize: 24, color: '#CBD5E1', lineHeight: 1.4 }}>
                  {primary.keyInterests.join(' · ')}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '2px solid #232B3A',
            paddingTop: 18,
            fontSize: 17,
            color: '#94A3B8',
          }}
        >
          <span>Quellen: Weltbank · SIGAR · UNDP · UN Women · ICG</span>
          <span style={{ color: '#34D399', fontWeight: 700 }}>
            0 / 8 im Marshallplan-Quadranten
          </span>
        </div>
      </div>
    ), locale),
    {
      width,
      height,
      fonts: RTL_LOCALES.includes(locale)
        ? [
            {
              name: 'Noto Sans Arabic',
              data: await arabicRegularFontData,
              weight: 400,
              style: 'normal',
            },
            {
              name: 'Noto Sans Arabic',
              data: await arabicBoldFontData,
              weight: 700,
              style: 'normal',
            },
          ]
        : undefined,
      headers: {
        'Cache-Control': 'public, max-age=3600',
      },
    },
  );
}
