import rawActors from '@data/actors.json';
import rawAiData from '@data/ai-perspectives.json';
import rawCorridors from '@data/corridors.json';
import { ChapterNav } from '@/components/ChapterNav';
import { Header } from '@/components/Header';
import { MethodologyFooter } from '@/components/MethodologyFooter';
import { StoryWorkspace } from '@/components/StoryWorkspace';
import { I18nProvider } from '@/i18n/I18nProvider';
import type { Actor, AiPerspectivesData, TradeCorridor } from '@/types/actor';

const ACTORS = rawActors as Actor[];
const CORRIDORS = rawCorridors as TradeCorridor[];
const AI_DATA = rawAiData as AiPerspectivesData;

export default function HomePage() {
  return (
    <I18nProvider>
      <div className="editorial-grid-bg min-h-screen bg-[#0B0E14] text-[#F4F1EA]">
        <ChapterNav />
        <Header />

        <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <StoryWorkspace actors={ACTORS} corridors={CORRIDORS} aiData={AI_DATA} />
          <MethodologyFooter />
        </main>
      </div>
    </I18nProvider>
  );
}
