'use client';

import { Languages } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';
import { LOCALE_LABELS, LOCALES } from '@/i18n/translations';
import type { Locale } from '@/i18n/translations';

export function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();

  return (
    <label className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#2E384B] bg-[#111620] px-3 py-1.5 text-xs text-slate-300">
      <Languages className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
      <span className="sr-only">Sprache wählen</span>
      <select
        value={locale}
        onChange={(event) => setLocale(event.target.value as Locale)}
        aria-label="Sprache wählen"
        className="cursor-pointer bg-transparent font-medium text-[#F4F1EA] outline-none"
      >
        {LOCALES.map((item) => (
          <option key={item} value={item} className="bg-[#111620]">
            {LOCALE_LABELS[item]}
          </option>
        ))}
      </select>
    </label>
  );
}
