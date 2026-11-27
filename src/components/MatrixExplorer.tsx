'use client';

import { useEffect, useMemo, useState } from 'react';
import { ActorDrawer } from '@/components/ActorDrawer';
import { FilterBar } from '@/components/FilterBar';
import { QuadrantMatrix } from '@/components/QuadrantMatrix';
import type { Actor, CategoryFilter } from '@/types/actor';
import { useI18n } from '@/i18n/I18nProvider';

interface MatrixExplorerProps {
  actors: Actor[];
  onOpenFactCard?: (actorId: string) => void;
}

export function MatrixExplorer({ actors, onOpenFactCard }: MatrixExplorerProps) {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');
  const [selectedActorId, setSelectedActorId] = useState<string | null>(null);
  const [year, setYear] = useState<'2021' | '2026'>('2026');
  const [showTrajectories, setShowTrajectories] = useState(true);

  const visibleActors = useMemo(
    () =>
      activeFilter === 'all'
        ? actors
        : actors.filter((actor) => actor.category === activeFilter),
    [actors, activeFilter],
  );

  const selectedActor = useMemo(
    () => actors.find((actor) => actor.id === selectedActorId) ?? null,
    [actors, selectedActorId],
  );

  const handleFilterChange = (nextFilter: CategoryFilter) => {
    setActiveFilter(nextFilter);
    if (selectedActorId) {
      const stillVisible =
        nextFilter === 'all' ||
        actors.some((a) => a.id === selectedActorId && a.category === nextFilter);
      if (!stillVisible) {
        setSelectedActorId(null);
      }
    }
  };

  useEffect(() => {
    if (!selectedActorId) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedActorId(null);
        return;
      }

      if (visibleActors.length <= 1) return;
      const currentIdx = visibleActors.findIndex((a) => a.id === selectedActorId);
      if (currentIdx === -1) return;

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        const nextIdx = (currentIdx + 1) % visibleActors.length;
        setSelectedActorId(visibleActors[nextIdx].id);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        const prevIdx =
          (currentIdx - 1 + visibleActors.length) % visibleActors.length;
        setSelectedActorId(visibleActors[prevIdx].id);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedActorId, visibleActors]);

  return useI18n().localize((
    <section
      id="matrix"
      aria-label="Positionsmatrix: Kooperation vs. Menschenrechte"
      className="scroll-mt-16 border-b border-[#232B3A] pb-14"
    >
      <div className="space-y-4">
        <FilterBar
          actors={actors}
          activeFilter={activeFilter}
          year={year}
          showTrajectories={showTrajectories}
          onFilterChange={handleFilterChange}
          onYearChange={setYear}
          onToggleTrajectories={() => setShowTrajectories((prev) => !prev)}
        />

        <QuadrantMatrix
          actors={actors}
          activeFilter={activeFilter}
          selectedActorId={selectedActorId}
          year={year}
          showTrajectories={showTrajectories}
          onSelectActor={(actor) => setSelectedActorId(actor.id)}
        />
      </div>

      <ActorDrawer
        actor={selectedActor}
        visibleActors={visibleActors}
        year={year}
        onClose={() => setSelectedActorId(null)}
        onSelectActor={(actor) => setSelectedActorId(actor.id)}
        onOpenFactCard={onOpenFactCard}
      />
    </section>
  ));
}
