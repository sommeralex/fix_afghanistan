'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import { localizeNode } from '@/i18n/localize';
import { isLocale, RTL_LOCALES, translateText } from '@/i18n/translations';
import type { Locale } from '@/i18n/translations';

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (text: string) => string;
  localize: (node: ReactNode) => ReactNode;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('de');

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('lang');
    const stored = window.localStorage.getItem('afghanistan-locale');
    const browserLocale = navigator.language.toLowerCase().split('-')[0];
    if (isLocale(requested)) {
      setLocaleState(requested);
    } else if (isLocale(stored)) {
      setLocaleState(stored);
    } else if (isLocale(browserLocale)) {
      setLocaleState(browserLocale);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = RTL_LOCALES.includes(locale) ? 'rtl' : 'ltr';
    window.localStorage.setItem('afghanistan-locale', locale);
    const url = new URL(window.location.href);
    url.searchParams.set('lang', locale);
    window.history.replaceState(null, '', url);
  }, [locale]);

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
  }, []);

  const t = useCallback((text: string) => translateText(text, locale), [locale]);
  const localize = useCallback(
    (node: ReactNode) => localizeNode(node, locale),
    [locale],
  );

  const value = useMemo(
    () => ({ locale, setLocale, t, localize }),
    [locale, setLocale, t, localize],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useI18n must be used within I18nProvider');
  return context;
}
