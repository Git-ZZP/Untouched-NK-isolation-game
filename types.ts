export enum GameStage {
  Intro = 'INTRO',
  BufferPrep = 'BUFFER_PREP',
  Labeling = 'LABELING',
  Separation = 'SEPARATION',
  Results = 'RESULTS',
  GameOver = 'GAME_OVER'
}

export interface GameState {
  currentStage: GameStage;
  score: number;
  errors: string[];
  history: string[]; // Log of actions for final report
  startTime: number;
}

export interface BufferIngredients {
  pbs: boolean;
  bsa: boolean; // 0.5% BSA
  edta: boolean; // 2mM EDTA
  water: boolean;
  ethanol: boolean;
  fbs: boolean;
}

export enum TempCondition {
  RoomTemp = 'RT',
  Fridge = 'FRIDGE', // 2-8C
  Freezer = 'FREEZER' // <0C
}