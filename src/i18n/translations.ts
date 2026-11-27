import { enMessages } from './messages/en';
import { faMessages } from './messages/fa';
import { urMessages } from './messages/ur';
import { zhMessages } from './messages/zh';

export const LOCALES = ['de', 'en', 'zh', 'fa', 'ur'] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_LABELS: Record<Locale, string> = {
  de: 'Deutsch',
  en: 'English',
  zh: '中文',
  fa: 'فارسی',
  ur: 'اردو',
};

export const RTL_LOCALES: readonly Locale[] = ['fa', 'ur'];

const MESSAGES: Record<Exclude<Locale, 'de'>, Record<string, string>> = {
  en: enMessages,
  zh: zhMessages,
  fa: faMessages,
  ur: urMessages,
};

export function isLocale(value: string | null): value is Locale {
  return value !== null && LOCALES.includes(value as Locale);
}

export function translateText(text: string, locale: Locale): string {
  if (locale === 'de') return text;

  const normalized = text.replace(/\s+/g, ' ').trim();
  if (!normalized) return text;

  const translated = MESSAGES[locale][normalized] ?? normalized;
  const leading = text.match(/^\s*/)?.[0] ?? '';
  const trailing = text.match(/\s*$/)?.[0] ?? '';
  return `${leading}${translated}${trailing}`;
}
