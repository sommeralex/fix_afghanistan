'use client';

import type { FC } from 'react';
import { GitCommitHorizontal } from 'lucide-react';
import type { Actor, CategoryFilter } from '@/types/actor';
import { CATEGORY_CONFIG } from '@/utils/quadrants';
import { useI18n } from '@/i18n/I18nProvider';

interface FilterBarProps {
  actors: Actor[];
  activeFilter: CategoryFilter;
  year: '2021' | '2026';
  showTrajectories: boolean;
  onFilterChange: (filter: CategoryFilter) => void;
  onYearChange: (year: '2021' | '2026') => void;
  onToggleTrajectories: () => void;
}

interface FilterOption {
  id: CategoryFilter;
  label: string;
  dotColor?: string;
}

const FILTER_OPTIONS: FilterOption[] = [
  { id: 'all', label: 'Alle' },
  { id: 'neighbor', label: CATEGORY_CONFIG.neighbor.label, dotColor: CATEGORY_CONFIG.neighbor.color },
  { id: 'power', label: CATEGORY_CONFIG.power.label, dotColor: CATEGORY_CONFIG.power.color },
  { id: 'west', label: CATEGORY_CONFIG.west.label, dotColor: CATEGORY_CONFIG.west.color },
];

export const FilterBar: FC<FilterBarProps> = ({
  actors,
  activeFilter,
  year,
  showTrajectories,
  onFilterChange,
  onYearChange,
  onToggleTrajectories,
}) => {
  const getCount = (filterId: CategoryFilter): number => {
    if (filterId === 'all') return actors.length;
    return actors.filter((a) => a.category === filterId).length;
  };

  return useI18n().localize((
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div
        role="tablist"
        aria-label="Akteursgruppen filtern"
        className="flex flex-wrap items-center gap-2"
      >
        {FILTER_OPTIONS.map((option) => {
          const isActive = activeFilter === option.id;
          const count = getCount(option.id);
          return (
            <button
              key={option.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onFilterChange(option.id)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all duration-150 ${
                isActive
                  ? 'border-[#F4F1EA]/60 bg-[#F4F1EA] text-[#0B0E14] shadow-sm'
                  : 'border-[#232B3A] bg-[#111620] text-slate-300 hover:border-slate-500 hover:text-[#F4F1EA]'
              }`}
            >
              {option.dotColor && (
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: option.dotColor }}
                />
              )}
              <span>{option.label}</span>
              <span
                className={`font-mono text-[11px] ${
                  isActive ? 'text-[#0B0E14]/70' : 'text-slate-500'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Time-Shift Controls */}
      <div className="flex flex-wrap items-center gap-2">
        <div
          role="group"
          aria-label="Zeitpunkt wählen"
          className="inline-flex rounded-full border border-[#232B3A] bg-[#111620] p-0.5"
        >
          {(['2021', '2026'] as const).map((y) => {
            const active = year === y;
            return (
              <button
                key={y}
                type="button"
                onClick={() => onYearChange(y)}
                className={`cursor-pointer rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
                  active
                    ? 'bg-[#F4F1EA] text-[#0B0E14]'
                    : 'text-slate-400 hover:text-[#F4F1EA]'
                }`}
              >
                {y === '2021' ? 'Ende 2021' : 'Stand 2026'}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onToggleTrajectories}
          disabled={year === '2021'}
          aria-pressed={showTrajectories}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all disabled:cursor-not-allowed disabled:opacity-40 ${
            showTrajectories && year === '2026'
              ? 'border-amber-400/50 bg-amber-400/10 text-amber-200'
              : 'border-[#232B3A] bg-[#111620] text-slate-400 hover:text-[#F4F1EA]'
          }`}
        >
          <GitCommitHorizontal className="h-3.5 w-3.5" />
          <span>Bewegungspfade 21→26</span>
        </button>
      </div>
    </div>
  ));
};
