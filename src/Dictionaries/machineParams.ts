import {
  FIXTURE_ID,
  FixtureType,
  MachinePower,
  POWER_ID,
  SYSTEM_RIGIDITY_ID,
  SystemRigidity,
} from '../types';

export const power: Array<MachinePower> = [
  {
    id: POWER_ID.p0_5,
    title: 'до 5 кВт (лёгкий фрезерный станок, напр. 6Р80)',
    minValue: 0,
    maxValue: 5,
    nominalPowerKw: 4.0,
    minRpm: 50,
    maxRpm: 2240,
    efficiency: 0.78,
    servicingPct: 5.0,
    restPct: 4.5,
  },
  {
    id: POWER_ID.p5_10,
    title: 'от 5 до 10 кВт (средний консольный станок, напр. 6Р12)',
    minValue: 5,
    maxValue: 10,
    nominalPowerKw: 7.5,
    minRpm: 31.5,
    maxRpm: 1600,
    efficiency: 0.8,
    servicingPct: 6.0,
    restPct: 5.0,
  },
  {
    id: POWER_ID.p10_INF,
    title: 'свыше 10 кВт (тяжёлый / ЧПУ станок, напр. 6Р13)',
    minValue: 10,
    maxValue: 100,
    nominalPowerKw: 11.0,
    minRpm: 25,
    maxRpm: 4000,
    efficiency: 0.82,
    servicingPct: 7.0,
    restPct: 5.0,
  },
];

export const systemRigidity: Array<SystemRigidity> = [
  {
    id: SYSTEM_RIGIDITY_ID.Low,
    title: 'Пониженная (нежёсткая деталь / большой вылет)',
    feedFactor: 0.72,
    speedFactor: 0.85,
  },
  {
    id: SYSTEM_RIGIDITY_ID.Mid,
    title: 'Средняя (стандартная оснастка и оправка)',
    feedFactor: 1.0,
    speedFactor: 1.0,
  },
  {
    id: SYSTEM_RIGIDITY_ID.High,
    title: 'Повышенная (жёсткий корпус / короткий инструмент)',
    feedFactor: 1.18,
    speedFactor: 1.08,
  },
];

export const fixtureTypes: Array<FixtureType> = [
  {
    id: FIXTURE_ID.Vise,
    title: 'Тиски станочные (ручной винтовой зажим)',
    clampBaseMin: 0.35,
    massFactorMinPerKg: 0.04,
    setupTeardownMin: 14,
  },
  {
    id: FIXTURE_ID.StrapClamps,
    title: 'Прихваты с Т-пазами (2–4 болта)',
    clampBaseMin: 0.85,
    massFactorMinPerKg: 0.06,
    setupTeardownMin: 22,
  },
  {
    id: FIXTURE_ID.DividingHead,
    title: 'Делительная головка / поворотный стол',
    clampBaseMin: 0.75,
    massFactorMinPerKg: 0.05,
    setupTeardownMin: 28,
  },
  {
    id: FIXTURE_ID.ModularUSP,
    title: 'УСП / быстродействующее приспособление',
    clampBaseMin: 0.25,
    massFactorMinPerKg: 0.03,
    setupTeardownMin: 18,
  },
  {
    id: FIXTURE_ID.HydraulicChuck,
    title: 'Гидравлический / пневматический зажим',
    clampBaseMin: 0.18,
    massFactorMinPerKg: 0.025,
    setupTeardownMin: 25,
  },
];
