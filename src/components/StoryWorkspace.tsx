'use client';

import { useState } from 'react';
import { AiPerspectives } from '@/components/AiPerspectives';
import { FactCardStudio } from '@/components/FactCardStudio';
import { MatrixExplorer } from '@/components/MatrixExplorer';
import { ScarcityVsSabotage } from '@/components/ScarcityVsSabotage';
import { ScrollytellingIntro } from '@/components/ScrollytellingIntro';
import { TradeCorridors } from '@/components/TradeCorridors';
import { WomenReality } from '@/components/WomenReality';
import type { Actor, AiPerspectivesData, TradeCorridor } from '@/types/actor';
import { useI18n } from '@/i18n/I18nProvider';

interface StoryWorkspaceProps {
  actors: Actor[];
  corridors: TradeCorridor[];
  aiData: AiPerspectivesData;
}

export function StoryWorkspace({
  actors,
  corridors,
  aiData,
}: StoryWorkspaceProps) {
  const [factCardActorId, setFactCardActorId] = useState<string>('china');

  const handleOpenFactCard = (actorId: string) => {
    setFactCardActorId(actorId);
    const el = document.getElementById('fact-cards');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return useI18n().localize((
    <div className="space-y-14">
      <ScrollytellingIntro />
      <MatrixExplorer actors={actors} onOpenFactCard={handleOpenFactCard} />
      <TradeCorridors corridors={corridors} />
      <ScarcityVsSabotage />
      <WomenReality />
      <FactCardStudio
        actors={actors}
        actorId={factCardActorId}
        onActorChange={setFactCardActorId}
      />
      <AiPerspectives data={aiData} />
    </div>
  ));
}
