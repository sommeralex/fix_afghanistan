export type ActorCategory = 'neighbor' | 'power' | 'west';

export type CategoryFilter = 'all' | ActorCategory;

export type LabelPlacement = 'top' | 'bottom' | 'left' | 'right';

export interface HardFact {
  year: string;
  text: string;
  source?: string;
  sourceUrl?: string;
}

export interface ActorHistoricalScores {
  cooperationScore: number;
  humanRightsScore: number;
}

export interface ActorSubScores {
  diplomacy: number;
  trade: number;
  security: number;
  sanctions: number;
  nonRecognition: number;
  womensRightsPressure: number;
}

export interface Actor {
  id: string;
  name: string;
  shortName: string;
  isoCode: string;
  category: ActorCategory;
  cooperationScore: number;
  humanRightsScore: number;
  scores2021: ActorHistoricalScores;
  subScores: ActorSubScores;
  labelPlacement: LabelPlacement;
  diplomaticStatus: string;
  summary: string;
  keyInterests: string[];
  hardFacts: HardFact[];
  contradiction: string;
  prClaim: string;
  hardReality: string;
}

export type QuadrantId = 'realpolitik' | 'isolation' | 'conflict' | 'marshall';

export interface QuadrantMeta {
  id: QuadrantId;
  title: string;
  subtitle: string;
  accentHex: string;
  badgeClass: string;
}

export type CorridorId = 'central-asia' | 'iran' | 'pakistan';

export interface TradeCorridor {
  id: CorridorId;
  name: string;
  regionLabel: string;
  color: string;
  shareBefore: number;
  shareCurrent: number;
  shareNote: string;
  hubs: string[];
  commodities: string[];
  keyProject: string;
  geopoliticalTakeaway: string;
  source: string;
}

export interface AiStrategyPillar {
  title: string;
  detail: string;
}

export interface AiStrategyWeights {
  regionalConditionality: number;
  economicLeverage: number;
  grassrootsEmpowerment: number;
  diplomaticPressure: number;
}

export type NeighborCountryId =
  | 'iran'
  | 'turkmenistan'
  | 'uzbekistan'
  | 'tajikistan'
  | 'china'
  | 'pakistan'
  | 'russia'
  | 'india';

export type NeighborStance =
  | 'stabilizer'
  | 'leverage'
  | 'conflict'
  | 'distance'
  | 'pragmatic';

export interface NeighborAssessment {
  countryId: NeighborCountryId;
  countryName: string;
  isDirectNeighbor: boolean;
  stance: NeighborStance;
  leverageScore: number;
  recommendedAction: string;
  obstacle: string;
}

export interface AiPerspective {
  id: string;
  modelName: string;
  provider: string;
  date: string;
  badgeColor: string;
  coreThesis: string;
  strategyPillars: AiStrategyPillar[];
  roleNeighborsVsWest: string;
  womenEmpowermentFocus: string;
  blindSpot: string;
  weights: AiStrategyWeights;
  neighborAssessments?: NeighborAssessment[];
}

export interface AiSynthesis {
  lastUpdated: string;
  comparisonSummary: string;
  consensusPoints: string[];
  divergencePoints: string[];
  neighborDivergenceHighlight?: string;
}

export interface AiPerspectivesData {
  benchmarkPrompt: string;
  perspectives: AiPerspective[];
  synthesis: AiSynthesis;
}
