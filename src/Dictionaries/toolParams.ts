import {
  CUTTER_TYPE_ID,
  CutterType,
  TOOL_MATERIAL_ID,
  ToolMaterial,
} from '../types';

export const cutterTypes: Array<CutterType> = [
  {
    id: CUTTER_TYPE_ID.FaceMill,
    title: 'Торцовая фреза',
    defaultDiameter: 100,
    defaultTeeth: 6,
    toolLifeMin: 180,
    approachType: 'face',
  },
  {
    id: CUTTER_TYPE_ID.CylindricalMill,
    title: 'Цилиндрическая фреза',
    defaultDiameter: 80,
    defaultTeeth: 8,
    toolLifeMin: 150,
    approachType: 'cylindrical',
  },
  {
    id: CUTTER_TYPE_ID.EndMill,
    title: 'Концевая фреза',
    defaultDiameter: 25,
    defaultTeeth: 4,
    toolLifeMin: 120,
    approachType: 'cylindrical',
  },
  {
    id: CUTTER_TYPE_ID.SlotMill,
    title: 'Шпоночная фреза',
    defaultDiameter: 16,
    defaultTeeth: 2,
    toolLifeMin: 90,
    approachType: 'plunge',
  },
  {
    id: CUTTER_TYPE_ID.DiscMill,
    title: 'Дисковая трёхсторонняя фреза',
    defaultDiameter: 125,
    defaultTeeth: 12,
    toolLifeMin: 160,
    approachType: 'cylindrical',
  },
];

export const toolMaterials: Array<ToolMaterial> = [
  {
    id: TOOL_MATERIAL_ID.HSS,
    title: 'Быстрорежущая сталь (Р6М5 / HSS)',
    gradeExample: 'Р6М5',
    speedFactor: 1.0,
    feedFactor: 1.0,
  },
  {
    id: TOOL_MATERIAL_ID.CarbideBrazed,
    title: 'Твёрдый сплав напайной (Т15К6 / ВК8)',
    gradeExample: 'Т15К6 / ВК8',
    speedFactor: 2.35,
    feedFactor: 1.12,
  },
  {
    id: TOOL_MATERIAL_ID.CarbideIndexable,
    title: 'Сменные твёрдосплавные пластины с покрытием',
    gradeExample: 'TiAlN P25',
    speedFactor: 3.1,
    feedFactor: 1.22,
  },
  {
    id: TOOL_MATERIAL_ID.SolidCarbide,
    title: 'Монолитный твёрдый сплав (ВК8-М / VHM)',
    gradeExample: 'VHM TiSiN',
    speedFactor: 3.4,
    feedFactor: 1.15,
  },
];
