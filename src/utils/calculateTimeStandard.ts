import {
  CalculationInputState,
  FormulaStep,
  TimeStandardResult,
} from '../types';

const roundTo = (val: number, decimals = 2): number => {
  const factor = Math.pow(10, decimals);
  return Math.round(val * factor) / factor;
};

export function calculateTimeStandard(
  input: CalculationInputState
): TimeStandardResult {
  const missingFields: string[] = [];

  if (!input.material) missingFields.push('Материал заготовки');
  if (!input.machinePower) missingFields.push('Мощность станка');
  if (!input.systemRigidity) missingFields.push('Жёсткость системы');
  if (!input.fixtureType) missingFields.push('Тип приспособления');
  if (!input.cutterType) missingFields.push('Тип фрезы');
  if (!input.toolMaterial) missingFields.push('Материал режущей части');
  if (!input.millingType) missingFields.push('Тип фрезерования');
  if (!input.roughness) missingFields.push('Шероховатость Ra');
  if (input.cutterDiameterMm <= 0) missingFields.push('Диаметр фрезы D');
  if (input.cutterTeethCount <= 0) missingFields.push('Число зубьев z');
  if (input.surfaceLengthMm <= 0) missingFields.push('Длина обработки l');
  if (input.millingWidthMm <= 0) missingFields.push('Ширина фрезерования B');
  if (input.depthOfCutMm <= 0) missingFields.push('Глубина резания t');
  if (input.totalAllowanceMm <= 0) missingFields.push('Общий припуск h');
  if (input.batchSize <= 0) missingFields.push('Размер партии N');

  if (missingFields.length > 0) {
    return {
      isReady: false,
      missingFields,
      cuttingSpeedMMin: 0,
      spindleRpm: 0,
      feedPerToothMm: 0,
      minuteFeedMmMin: 0,
      requiredPowerKw: 0,
      machineAvailablePowerKw: input.machinePower?.nominalPowerKw ?? 0,
      powerUtilizationPct: 0,
      powerExceeded: false,
      approachLengthMm: 0,
      overrunLengthMm: 0,
      totalTravelMm: 0,
      passesCount: 0,
      widthPassesCount: 0,
      totalPassesCount: 0,
      basicTimeTo: 0,
      clampTimeTust: 0,
      handlingTimeTpereh: 0,
      inspectionTimeTizm: 0,
      auxiliaryTimeTa: 0,
      operativeTimeTop: 0,
      servicingPct: 0,
      restPct: 0,
      servicingTimeTs: 0,
      restTimeTr: 0,
      pieceTimeTp: 0,
      setupTeardownTimeTsu: 0,
      setupPerPieceMin: 0,
      pieceCalcTimeTpc: 0,
      totalBatchTimeMin: 0,
      totalBatchTimeHours: 0,
      shiftOutputPcs: 0,
      formulaSteps: [],
    };
  }

  const mat = input.material!;
  const machine = input.machinePower!;
  const rigidity = input.systemRigidity!;
  const fixture = input.fixtureType!;
  const cutter = input.cutterType!;
  const toolMat = input.toolMaterial!;
  const milling = input.millingType!;
  const roughness = input.roughness!;

  const D = input.cutterDiameterMm;
  const z = input.cutterTeethCount;
  const l = input.surfaceLengthMm;
  const B = input.millingWidthMm;
  const t = input.depthOfCutMm;
  const h = input.totalAllowanceMm;
  const N = input.batchSize;
  const mass = Math.max(0.1, input.workpieceMassKg);

  // 1. Depth & Width passes
  const passesCount = Math.max(1, Math.ceil(h / t));
  const effectiveCutWidth =
    cutter.approachType === 'plunge' ? Math.min(B, D) : Math.min(B, D * 0.85);
  const widthPassesCount =
    B <= D ? 1 : Math.max(1, Math.ceil(B / Math.max(1, effectiveCutWidth)));
  const totalPassesCount = passesCount * widthPassesCount;
  const bPass = Math.min(B, D);

  // 2. Feed per tooth Sz (mm/tooth)
  const rawSz =
    mat.baseSz *
    toolMat.feedFactor *
    rigidity.feedFactor *
    milling.feedFactor *
    roughness.feedFactor;
  const feedPerToothMm = roundTo(Math.min(0.35, Math.max(0.015, rawSz)), 3);

  // 3. Cutting Speed V (m/min)
  const T = cutter.toolLifeMin;
  const Kv =
    mat.km * toolMat.speedFactor * rigidity.speedFactor * milling.speedFactor;
  const denominator =
    Math.pow(T, mat.m) *
    Math.pow(Math.max(0.2, t), mat.xv) *
    Math.pow(feedPerToothMm, mat.yv) *
    Math.pow(Math.max(1, bPass), mat.uv) *
    Math.pow(z, mat.pv);
  const rawV = ((mat.cv * Math.pow(D, mat.qv)) / denominator) * Kv;

  // 4. Spindle RPM n (rpm) clamped to machine envelope
  const rawRpm = (1000 * rawV) / (Math.PI * D);
  const spindleRpm = Math.round(
    Math.min(machine.maxRpm, Math.max(machine.minRpm, rawRpm))
  );
  const cuttingSpeedMMin = roundTo((Math.PI * D * spindleRpm) / 1000, 1);

  // 5. Minute Feed Sm (mm/min)
  const minuteFeedMmMin = roundTo(feedPerToothMm * z * spindleRpm, 1);

  // 6. Cutting Force & Power check (kW)
  const cuttingForceN =
    (10 *
      mat.cp *
      Math.pow(Math.max(0.2, t), mat.xp) *
      Math.pow(feedPerToothMm, mat.yp) *
      Math.pow(Math.max(1, bPass), mat.up) *
      z) /
    (Math.pow(D, mat.wp) * Math.pow(Math.max(10, spindleRpm), 0.1));
  const requiredPowerKw = roundTo(
    (cuttingForceN * cuttingSpeedMMin) / (60000 * machine.efficiency),
    2
  );
  const machineAvailablePowerKw = machine.nominalPowerKw;
  const powerUtilizationPct = roundTo(
    (requiredPowerKw / machineAvailablePowerKw) * 100,
    1
  );
  const powerExceeded = requiredPowerKw > machineAvailablePowerKw;

  // 7. Cutter approach l1 & overrun l2 (mm)
  let approachLengthMm = 2;
  let overrunLengthMm = 3;

  if (cutter.approachType === 'face') {
    if (bPass < D) {
      approachLengthMm =
        0.5 * (D - Math.sqrt(Math.max(0, D * D - bPass * bPass))) + 3;
    } else {
      approachLengthMm = 0.5 * D + 3;
    }
    overrunLengthMm = 4;
  } else if (cutter.approachType === 'cylindrical') {
    const underRoot = t * (D - t);
    approachLengthMm =
      underRoot > 0 ? Math.sqrt(underRoot) + 2 : 0.5 * D + 2;
    overrunLengthMm = 3;
  } else {
    approachLengthMm = 2;
    overrunLengthMm = 2;
  }

  approachLengthMm = roundTo(approachLengthMm, 1);
  overrunLengthMm = roundTo(overrunLengthMm, 1);
  const totalTravelMm = roundTo(l + approachLengthMm + overrunLengthMm, 1);

  // 8. Time Norm Breakdown (minutes)
  const basicTimeTo = roundTo(
    (totalTravelMm / Math.max(1, minuteFeedMmMin)) * totalPassesCount,
    3
  );

  const clampTimeTust = roundTo(
    fixture.clampBaseMin + mass * fixture.massFactorMinPerKg,
    3
  );
  const handlingTimeTpereh = roundTo(
    milling.handleTimePerPassMin * totalPassesCount,
    3
  );
  const inspectionTimeTizm = roundTo(roughness.inspectionTimeMin, 3);
  const auxiliaryTimeTa = roundTo(
    clampTimeTust + handlingTimeTpereh + inspectionTimeTizm,
    3
  );

  const operativeTimeTop = roundTo(basicTimeTo + auxiliaryTimeTa, 3);

  const servicingPct =
    input.servicingPctOverride !== null
      ? input.servicingPctOverride
      : machine.servicingPct;
  const restPct =
    input.restPctOverride !== null ? input.restPctOverride : machine.restPct;

  const servicingTimeTs = roundTo(operativeTimeTop * (servicingPct / 100), 3);
  const restTimeTr = roundTo(operativeTimeTop * (restPct / 100), 3);

  const pieceTimeTp = roundTo(
    operativeTimeTop + servicingTimeTs + restTimeTr,
    3
  );

  const setupTeardownTimeTsu = roundTo(
    fixture.setupTeardownMin + (totalPassesCount > 1 ? 3 : 0),
    1
  );
  const setupPerPieceMin = roundTo(setupTeardownTimeTsu / N, 3);
  const pieceCalcTimeTpc = roundTo(pieceTimeTp + setupPerPieceMin, 3);

  const totalBatchTimeMin = roundTo(pieceCalcTimeTpc * N, 1);
  const totalBatchTimeHours = roundTo(totalBatchTimeMin / 60, 2);
  const shiftOutputPcs =
    pieceCalcTimeTpc > 0 ? Math.floor(480 / pieceCalcTimeTpc) : 0;

  const formulaSteps: FormulaStep[] = [
    {
      symbol: 'Sz',
      name: 'Подача на зуб',
      formula: 'Sz = Sz_баз · K_инстр · K_жёст · K_опер · K_Ra',
      substitution: `${mat.baseSz} · ${toolMat.feedFactor} · ${rigidity.feedFactor} · ${milling.feedFactor} · ${roughness.feedFactor}`,
      result: `${feedPerToothMm} мм/зуб`,
    },
    {
      symbol: 'V, n',
      name: 'Скорость резания и частота вращения',
      formula: 'n = (1000 · V) / (π · D)',
      substitution: `(1000 · ${cuttingSpeedMMin}) / (3,1416 · ${D})`,
      result: `${spindleRpm} об/мин (V = ${cuttingSpeedMMin} м/мин)`,
    },
    {
      symbol: 'Sм',
      name: 'Минутная подача',
      formula: 'Sм = Sz · z · n',
      substitution: `${feedPerToothMm} · ${z} · ${spindleRpm}`,
      result: `${minuteFeedMmMin} мм/мин`,
    },
    {
      symbol: 'L',
      name: 'Расчётная длина хода фрезы',
      formula: 'L = l + l₁ + l₂',
      substitution: `${l} + ${approachLengthMm} + ${overrunLengthMm}`,
      result: `${totalTravelMm} мм (${totalPassesCount} прох.)`,
    },
    {
      symbol: 'Tо',
      name: 'Основное (машинное) время',
      formula: 'Tо = (L / Sм) · i',
      substitution: `(${totalTravelMm} / ${minuteFeedMmMin}) · ${totalPassesCount}`,
      result: `${basicTimeTo} мин`,
    },
    {
      symbol: 'Tв',
      name: 'Вспомогательное время',
      formula: 'Tв = Tуст + Tперех + Tизм',
      substitution: `${clampTimeTust} + ${handlingTimeTpereh} + ${inspectionTimeTizm}`,
      result: `${auxiliaryTimeTa} мин`,
    },
    {
      symbol: 'Tоп',
      name: 'Оперативное время',
      formula: 'Tоп = Tо + Tв',
      substitution: `${basicTimeTo} + ${auxiliaryTimeTa}`,
      result: `${operativeTimeTop} мин`,
    },
    {
      symbol: 'Tшт',
      name: 'Штучное время',
      formula: 'Tшт = Tоп + Tобс + Tотл = Tоп · (1 + (αобс + αотл) / 100)',
      substitution: `${operativeTimeTop} + ${servicingTimeTs} + ${restTimeTr}`,
      result: `${pieceTimeTp} мин`,
    },
    {
      symbol: 'Tш-к',
      name: 'Штучно-калькуляционное время',
      formula: 'Tш-к = Tшт + Tп-з / N',
      substitution: `${pieceTimeTp} + ${setupTeardownTimeTsu} / ${N}`,
      result: `${pieceCalcTimeTpc} мин`,
    },
  ];

  return {
    isReady: true,
    missingFields: [],
    cuttingSpeedMMin,
    spindleRpm,
    feedPerToothMm,
    minuteFeedMmMin,
    requiredPowerKw,
    machineAvailablePowerKw,
    powerUtilizationPct,
    powerExceeded,
    approachLengthMm,
    overrunLengthMm,
    totalTravelMm,
    passesCount,
    widthPassesCount,
    totalPassesCount,
    basicTimeTo,
    clampTimeTust,
    handlingTimeTpereh,
    inspectionTimeTizm,
    auxiliaryTimeTa,
    operativeTimeTop,
    servicingPct,
    restPct,
    servicingTimeTs,
    restTimeTr,
    pieceTimeTp,
    setupTeardownTimeTsu,
    setupPerPieceMin,
    pieceCalcTimeTpc,
    totalBatchTimeMin,
    totalBatchTimeHours,
    shiftOutputPcs,
    formulaSteps,
  };
}
