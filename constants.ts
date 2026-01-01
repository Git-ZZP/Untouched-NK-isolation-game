export const PRODUCT_NAME = "SOLIDEX™-ISOEx Untouched Human NK Cell Isolation Kit";
export const COMPANY_NAME = "GENEMEDI";

export const STAGE_TITLES = {
  INTRO: "Mission Briefing",
  BUFFER_PREP: "Stage 1: Buffer Preparation",
  LABELING: "Stage 2: Labeling & Incubation",
  SEPARATION: "Stage 3: Magnetic Separation",
  RESULTS: "Stage 4: Analysis Report",
  GAME_OVER: "Mission Failed"
};

// Flow Cytometry Mock Data Generation
const generatePoints = (count: number, xMean: number, yMean: number, spread: number) => {
  return Array.from({ length: count }).map(() => ({
    x: Math.max(0, Math.min(1000, xMean + (Math.random() - 0.5) * spread)),
    y: Math.max(0, Math.min(1000, yMean + (Math.random() - 0.5) * spread)),
  }));
};

// CD3 (x), CD56 (y)
// NK Cells are CD3- CD56+ (Low X, High Y)
export const PRE_ISOLATION_DATA = [
  ...generatePoints(80, 200, 800, 300), // NK (approx 8%)
  ...generatePoints(600, 800, 200, 400), // T Cells CD3+ (Main bulk)
  ...generatePoints(320, 200, 200, 400), // Other
];

export const POST_ISOLATION_DATA = [
  ...generatePoints(940, 200, 800, 150), // NK (94.3%) - Tight cluster
  ...generatePoints(30, 800, 200, 400), // Residual T
  ...generatePoints(30, 200, 200, 400), // Residual Other
];
