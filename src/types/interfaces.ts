export enum Material {
  Steel = 'steel',
  CastIron = 'cast_iron',
  Aluminum = 'aluminum',
  Copper = 'copper',
  StainlessSteel = 'stainless_steel',
  Titanium = 'titanium',
}

export interface BlankMaterials {
  id: Material;
  label: string;
  grade: string;
  hardnessHB: number;
  // Cutting speed empirical constants V = (Cv * D^qv / (T^m * t^xv * Sz^yv * B^uv * z^pv)) * Kv
  cv: number;
  qv: number;
  xv: number;
  yv: number;
  uv: number;
  pv: number;
  m: number;
  km: number;
  // Cutting power/force constants
  cp: number;
  xp: number;
  yp: number;
  up: number;
  wp: number;
  baseSz: number;
}

export enum POWER_ID {
  p0_5 = 'p0_5',
  p5_10 = 'p5_10',
  p10_INF = 'p10_inf',
}

export interface MachinePower {
  id: POWER_ID;
  title: string;
  minValue: number;
  maxValue: number;
  nominalPowerKw: number;
  minRpm: number;
  maxRpm: number;
  efficiency: number;
  servicingPct: number;
  restPct: number;
}

export enum SYSTEM_RIGIDITY_ID {
  Low = 'low',
  Mid = 'mid',
  High = 'high',
}

export interface SystemRigidity {
  id: SYSTEM_RIGIDITY_ID;
  title: string;
  feedFactor: number;
  speedFactor: number;
}

export enum FIXTURE_ID {
  Vise = 'vise',
  StrapClamps = 'strap_clamps',
  DividingHead = 'dividing_head',
  ModularUSP = 'modular_usp',
  HydraulicChuck = 'hydraulic_chuck',
}

export interface FixtureType {
  id: FIXTURE_ID;
  title: string;
  clampBaseMin: number;
  massFactorMinPerKg: number;
  setupTeardownMin: number;
}

export enum CUTTER_TYPE_ID {
  FaceMill = 'face_mill',
  CylindricalMill = 'cylindrical_mill',
  EndMill = 'end_mill',
  SlotMill = 'slot_mill',
  DiscMill = 'disc_mill',
}

export interface CutterType {
  id: CUTTER_TYPE_ID;
  title: string;
  defaultDiameter: number;
  defaultTeeth: number;
  toolLifeMin: number;
  approachType: 'face' | 'cylindrical' | 'plunge';
}

export enum TOOL_MATERIAL_ID {
  HSS = 'hss',
  CarbideBrazed = 'carbide_brazed',
  CarbideIndexable = 'carbide_indexable',
  SolidCarbide = 'solid_carbide',
}

export interface ToolMaterial {
  id: TOOL_MATERIAL_ID;
  title: string;
  gradeExample: string;
  speedFactor: number;
  feedFactor: number;
}

export enum MILLING_TYPE_ID {
  PlaneRough = 'plane_rough',
  PlaneFinish = 'plane_finish',
  StepShoulder = 'step_shoulder',
  SlotKeyway = 'slot_keyway',
  PocketContour = 'pocket_contour',
}

export interface MillingOperationType {
  id: MILLING_TYPE_ID;
  title: string;
  handleTimePerPassMin: number;
  speedFactor: number;
  feedFactor: number;
  recommendedDepth: number;
}

export interface RoughnessOption {
  value: number;
  label: string;
  feedFactor: number;
  inspectionTimeMin: number;
}

export interface CalculationInputState {
  material: BlankMaterials | null;
  workpieceMassKg: number;
  surfaceLengthMm: number;
  millingWidthMm: number;
  batchSize: number;

  machinePower: MachinePower | null;
  systemRigidity: SystemRigidity | null;
  fixtureType: FixtureType | null;

  cutterType: CutterType | null;
  toolMaterial: ToolMaterial | null;
  cutterDiameterMm: number;
  cutterTeethCount: number;

  millingType: MillingOperationType | null;
  totalAllowanceMm: number;
  depthOfCutMm: number;
  roughness: RoughnessOption | null;
  operationNumber: number;
  servicingPctOverride: number | null;
  restPctOverride: number | null;
}

export interface FormulaStep {
  symbol: string;
  name: string;
  formula: string;
  substitution: string;
  result: string;
}

export interface TimeStandardResult {
  isReady: boolean;
  missingFields: string[];

  // Cutting regime
  cuttingSpeedMMin: number;
  spindleRpm: number;
  feedPerToothMm: number;
  minuteFeedMmMin: number;
  requiredPowerKw: number;
  machineAvailablePowerKw: number;
  powerUtilizationPct: number;
  powerExceeded: boolean;

  // Geometry & Passes
  approachLengthMm: number;
  overrunLengthMm: number;
  totalTravelMm: number;
  passesCount: number;
  widthPassesCount: number;
  totalPassesCount: number;

  // Time Standard Breakdown (minutes)
  basicTimeTo: number;
  clampTimeTust: number;
  handlingTimeTpereh: number;
  inspectionTimeTizm: number;
  auxiliaryTimeTa: number;
  operativeTimeTop: number;
  servicingPct: number;
  restPct: number;
  servicingTimeTs: number;
  restTimeTr: number;
  pieceTimeTp: number;
  setupTeardownTimeTsu: number;
  setupPerPieceMin: number;
  pieceCalcTimeTpc: number;

  // Batch & Shift metrics
  totalBatchTimeMin: number;
  totalBatchTimeHours: number;
  shiftOutputPcs: number;

  // Formula audit
  formulaSteps: FormulaStep[];
}

export interface PresetExample {
  id: string;
  name: string;
  description: string;
  inputs: CalculationInputState;
}
