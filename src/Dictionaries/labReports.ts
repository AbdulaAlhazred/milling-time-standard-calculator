export interface LabReportData {
  number: number;
  fileName: string;
  title: string;
  subtitle: string;
  sections: {
    heading: string;
    paragraphs: string[];
    codeSnippet?: {
      caption: string;
      filePath: string;
      language: string;
      code: string;
    };
    bullets?: string[];
  }[];
  conclusion: string;
}

export const labReports: LabReportData[] = [
  {
    number: 1,
    fileName: 'Lab_Report_01.md',
    title: 'Laboratory Work №1',
    subtitle: 'Project Creation, Structure, and Interface Configuration',
    sections: [
      {
        heading: '1. Goal and Technology Stack',
        paragraphs: [
          'As part of this course, a web application was developed for the topic "Automation of Time Standard Calculations for Milling Operations". The primary objective was to build a clear, engineering-grade user interface allowing technologists to sequentially enter workpiece, machine, fixture, cutting tool, and machining parameters and automatically obtain time standard norms (basic time To, auxiliary time Ta, operative time Top, piece time Tp, and piece-calculation time Tpc).',
          'The application was developed using React 19 together with TypeScript. For the visual interface, the Material UI (MUI) component library (@mui/material, @emotion/react, @emotion/styled) and the clsx utility library were used. Using standardized MUI controls significantly accelerated development and ensured uniform styling across all form blocks.',
        ],
      },
      {
        heading: '2. Dependencies and Workspace Initialization',
        paragraphs: [
          'At the initial stage, the project workspace was configured with Vite, React, TypeScript, Material UI, Emotion, and clsx. Package versions are recorded in package.json so the environment can be reproduced consistently across machines.',
        ],
        codeSnippet: {
          caption: 'Figure 1 – Project dependencies configuration (package.json)',
          filePath: 'package.json',
          language: 'json',
          code: `{
  "dependencies": {
    "@emotion/react": "^11.14.0",
    "@emotion/styled": "^11.14.0",
    "@mui/material": "^7.x",
    "clsx": "^2.1.1",
    "react": "^19.0.1",
    "react-dom": "^19.0.1"
  }
}`,
        },
      },
      {
        heading: '3. Modular Project Architecture',
        paragraphs: [
          'Source files inside src/ are organized into dedicated directories so that UI components, normative dictionaries, custom SVG icons, TypeScript types, and calculation utilities remain strictly decoupled. In src/, the root component App.tsx integrates the Header bar and the three-column Content workspace.',
        ],
        codeSnippet: {
          caption: 'Figure 2 – Directory structure of src/ and root App.tsx',
          filePath: 'src/App.tsx',
          language: 'tsx',
          code: `src/
├── Components/
│   ├── BlankParams/
│   ├── Card/
│   ├── Content/
│   ├── Header/
│   ├── MachineParams/
│   ├── ProcessingParams/
│   ├── ReportsModal/
│   ├── TimeNormResults/
│   ├── ToolImage/
│   ├── ToolParams/
│   └── index.ts
├── Dictionaries/
├── icons/
├── types/
├── utils/
└── App.tsx

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <Box>
        <Header ... />
        <Content ... />
      </Box>
    </ThemeProvider>
  );
}`,
        },
      },
    ],
    conclusion:
      'As a result of Laboratory Work №1, the project environment, Material UI stack, and modular directory layout were established. In the next laboratory work, the first input block "Workpiece & Batch Parameters" (BlankParams) will be implemented.',
  },
  {
    number: 2,
    fileName: 'Lab_Report_02.md',
    title: 'Laboratory Work №2',
    subtitle: 'Workpiece and Batch Parameters (BlankParams)',
    sections: [
      {
        heading: '1. Purpose of the BlankParams Block',
        paragraphs: [
          'After defining the overall application structure, the first functional block — "Workpiece & Batch Parameters" (BlankParams) — was created. This block defines the workpiece material, milled surface length l, milling width B, workpiece mass m, and batch size N, which directly determine cutting speed V, approach/overrun travel L, clamping time T_clamp, and amortized setup time Tsu / N.',
          'To preserve a uniform layout across the application, BlankParams is wrapped inside the universal Card component and placed in src/Components/BlankParams/BlankParams.tsx.',
        ],
      },
      {
        heading: '2. Dictionaries and TypeScript Interfaces',
        paragraphs: [
          'To keep JSX markup clean and free of hardcoded reference tables, workpiece materials and their empirical cutting constants (Cv, qv, xv, yv, uv, pv, m, Km, Cp, baseSz) were placed in src/Dictionaries/blankMaterials.ts and typed via the BlankMaterials interface and Material enum in src/types/interfaces.ts.',
        ],
        codeSnippet: {
          caption: 'Figure 1 – Workpiece materials dictionary (src/Dictionaries/blankMaterials.ts)',
          filePath: 'src/Dictionaries/blankMaterials.ts',
          language: 'ts',
          code: `import { BlankMaterials, Material } from '../types';

export const blankMaterials: Array<BlankMaterials> = [
  { id: Material.Steel, label: 'Carbon Steel (AISI 1045 / Steel 45)', grade: 'Steel 45 (HB 190)', ... },
  { id: Material.CastIron, label: 'Gray Cast Iron (EN-GJL-200 / SCh20)', grade: 'SCh20 (HB 190)', ... },
  { id: Material.Aluminum, label: 'Aluminum Alloy (6061-T6 / D16T)', grade: 'D16T (HB 105)', ... },
  { id: Material.Copper, label: 'Copper Alloy (C11000 / M1)', grade: 'M1 (HB 85)', ... },
  { id: Material.StainlessSteel, label: 'Stainless Steel (AISI 321 / 12Cr18Ni10T)', ... },
  { id: Material.Titanium, label: 'Titanium Alloy (Ti-6Al-4V / VT6)', ... },
];`,
        },
      },
      {
        heading: '3. Material Autocomplete and Numeric Constraints',
        paragraphs: [
          'Inside BlankParams.tsx, Material UI Autocomplete binds blankMaterials via options and getOptionLabel, while numeric TextField controls capture milled length l, milling width B, workpiece mass, and batch size N. Negative values are prevented at input time using onKeyDown.',
        ],
        codeSnippet: {
          caption: 'Figure 2 – Implementation of BlankParams.tsx',
          filePath: 'src/Components/BlankParams/BlankParams.tsx',
          language: 'tsx',
          code: `<Card title="Workpiece & Batch Parameters">
  <Autocomplete<BlankMaterials>
    disablePortal
    size="small"
    options={blankMaterials}
    value={value.material}
    getOptionLabel={(opt) => opt.label}
    onChange={(_, newValue) => onChange({ material: newValue })}
    renderInput={(params) => <TextField {...params} label="Workpiece Material" />}
  />
  ...
</Card>`,
        },
      },
    ],
    conclusion:
      'The Workpiece & Batch Parameters block was successfully implemented and connected as the top card of the left column in Content. In the next laboratory work, the top navigation Header component will be developed.',
  },
  {
    number: 3,
    fileName: 'Lab_Report_03.md',
    title: 'Laboratory Work №3',
    subtitle: 'Application Header Component (Header)',
    sections: [
      {
        heading: '1. Header Role and Component Files',
        paragraphs: [
          'Following the creation of BlankParams, the upper navigation bar — component Header — was implemented in src/Components/Header/. It displays the application title "Automation of Time Standard Calculations for Milling Operations" alongside action buttons to open saved calculations, export calculation JSON files, and review the 8 laboratory reports.',
          'The Header directory contains header.tsx (Header.tsx), types.ts (defining MenuItem and HeaderProps), and index.ts for clean barrel exports.',
        ],
      },
      {
        heading: '2. Material UI AppBar and Menu Array',
        paragraphs: [
          'The header uses AppBar, Toolbar, Typography, Box, and Button from @mui/material. Setting flexGrow: 1 on Typography pushes the action buttons to the right side of the Toolbar. Rather than duplicating JSX for each button, the menuItems array is mapped dynamically using Array.prototype.map().',
        ],
        codeSnippet: {
          caption: 'Figure 1 – MenuItem types and Header.tsx implementation',
          filePath: 'src/Components/Header/Header.tsx',
          language: 'tsx',
          code: `const menuItems: Array<MenuItem> = [
  { id: 'openFile', title: 'Open Calculation' },
  { id: 'saveFile', title: 'Save Calculation' },
  { id: 'reports', title: '8 Lab Reports' },
];

export const Header: FC<HeaderProps> = ({ onOpenCalculation, onSaveCalculation, onOpenReports }) => (
  <AppBar component="nav" position="fixed">
    <Toolbar>
      <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
        Automation of Time Standard Calculations for Milling Operations
      </Typography>
      <Box sx={{ display: 'flex', gap: 1 }}>
        {menuItems.map((mi) => (
          <Button key={mi.id} onClick={() => handleMenuClick(mi.id)}>
            {mi.title}
          </Button>
        ))}
      </Box>
    </Toolbar>
  </AppBar>
);`,
        },
      },
    ],
    conclusion:
      'The persistent top Header was integrated into App.tsx with live Open/Save JSON calculation handlers and access to all 8 reports. In the next laboratory work, the main Content container will be configured.',
  },
  {
    number: 4,
    fileName: 'Lab_Report_04.md',
    title: 'Laboratory Work №4',
    subtitle: 'Content Container and Three-Column Layout (Content)',
    sections: [
      {
        heading: '1. Workspace Layout Organization',
        paragraphs: [
          'To structure all parameter groups beneath the fixed Header, the Content component was created in src/Components/Content/. It separates the workspace into three balanced columns: Column 1 (Workpiece, Machine & Fixture, and Cutter Parameters), Column 2 (Cutting Tool Diagram and Machining & Time Norm Parameters), and Column 3 (Time Standard Results and Formula Audit).',
        ],
      },
      {
        heading: '2. Separating Styles into useStyles.ts',
        paragraphs: [
          'Layout spacing, top offset (marginTop: 64px to clear the fixed AppBar), and responsive column rules are encapsulated in useStyles.ts and src/index.css, preventing duplication across column containers.',
        ],
        codeSnippet: {
          caption: 'Figure 1 – Content.tsx three-column composition and useStyles.ts',
          filePath: 'src/Components/Content/Content.tsx',
          language: 'tsx',
          code: `export const Content: FC<ContentProps> = ({ input, result, onChangeInput, onSelectPreset }) => {
  const classes = useStyles();
  return (
    <Box className={classes.conteiner}>
      <Box className={classes.column}>
        <BlankParams value={input} onChange={onChangeInput} />
        <MachineParams value={input} onChange={onChangeInput} />
        <ToolParams value={input} onChange={onChangeInput} />
      </Box>
      <Box className={classes.column}>
        <ToolImage input={input} result={result} />
        <ProcessingParams value={input} onChange={onChangeInput} />
      </Box>
      <Box className={classes.column}>
        <TimeNormResults input={input} result={result} onSelectPreset={onSelectPreset} />
      </Box>
    </Box>
  );
};`,
        },
      },
    ],
    conclusion:
      'The Content container provides a responsive three-column grid that keeps each functional block isolated in its own directory. In the next laboratory work, the collapsible Card wrapper and custom icons will be created.',
  },
  {
    number: 5,
    fileName: 'Lab_Report_05.md',
    title: 'Laboratory Work №5',
    subtitle: 'Accordion Card Component and Custom SVG Icons (Card & icons)',
    sections: [
      {
        heading: '1. Universal Collapsible Card Component',
        paragraphs: [
          'Because the application displays multiple engineering parameter groups simultaneously, each group must be collapsible so users can focus on the active section. Instead of repeating Accordion markup in every block, a shared Card component was created in src/Components/Card/Card.tsx using Accordion, AccordionSummary, and AccordionDetails from @mui/material together with clsx for composable class names.',
        ],
        codeSnippet: {
          caption: 'Figure 1 – Universal Card component (src/Components/Card/Card.tsx)',
          filePath: 'src/Components/Card/Card.tsx',
          language: 'tsx',
          code: `export const Card: FC<CardProps> = (props) => {
  const { classes: outerClasses, children, title, defaultExpanded = true } = props;
  const classes = useStyles();

  return (
    <Accordion className={clsx(classes.card, outerClasses?.container)} defaultExpanded={defaultExpanded}>
      <AccordionSummary expandIcon={<ExpandMore />}>
        <span className={clsx(classes.title, outerClasses?.title)}>{title}</span>
      </AccordionSummary>
      <AccordionDetails className={clsx(classes.cardContent, outerClasses?.content)}>
        {children}
      </AccordionDetails>
    </Accordion>
  );
};`,
        },
      },
      {
        heading: '2. Custom SVG Icon Directory (src/icons)',
        paragraphs: [
          'A dedicated src/icons/ catalog was created containing ExpandMore (used by AccordionSummary) and Tool (the scalable engineering SVG diagram used by ToolImage). Wrapping SVGs in typed React functional components enables responsive sizing and dynamic dimension callouts without quality loss.',
        ],
      },
    ],
    conclusion:
      'All parameter and result panels now share the same collapsible Card architecture and custom SVG icons. In the next laboratory work, Machine & Fixture Parameters will be built and refactored with external dictionaries.',
  },
  {
    number: 6,
    fileName: 'Lab_Report_06.md',
    title: 'Laboratory Work №6',
    subtitle: 'Machine & Fixture Parameters and Refactoring (MachineParams)',
    sections: [
      {
        heading: '1. Machine and Fixture Data Model',
        paragraphs: [
          'In milling time norm calculations, equipment parameters determine both allowable cutting power and auxiliary/setup times. In src/types/interfaces.ts, enumerations and interfaces were defined for MachinePower (POWER_ID), SystemRigidity (SYSTEM_RIGIDITY_ID), and FixtureType (FIXTURE_ID) — storing nominal power, spindle speed limits, efficiency, normative servicing/rest percentages, clamping base time, and setup-teardown time Tsu.',
        ],
        codeSnippet: {
          caption: 'Figure 1 – Machine, rigidity, and fixture types (src/types/interfaces.ts)',
          filePath: 'src/types/interfaces.ts',
          language: 'ts',
          code: `export enum POWER_ID { p0_5 = 'p0_5', p5_10 = 'p5_10', p10_INF = 'p10_inf' }
export enum SYSTEM_RIGIDITY_ID { Low = 'low', Mid = 'mid', High = 'high' }
export enum FIXTURE_ID { Vise = 'vise', StrapClamps = 'strap_clamps', DividingHead = 'dividing_head', ModularUSP = 'modular_usp', HydraulicChuck = 'hydraulic_chuck' }

export interface FixtureType {
  id: FIXTURE_ID;
  title: string;
  clampBaseMin: number;
  massFactorMinPerKg: number;
  setupTeardownMin: number;
}`,
        },
      },
      {
        heading: '2. Refactoring Data Out of JSX',
        paragraphs: [
          'All equipment arrays (power, systemRigidity, fixtureTypes) were extracted into src/Dictionaries/machineParams.ts. MachineParams.tsx imports only the typed arrays and binds them to Material UI Autocomplete fields using getOptionLabel={(o) => o.title}.',
        ],
      },
    ],
    conclusion:
      'Separating normative equipment data into Dictionaries allows adding new milling machines or fixtures without modifying UI markup. In the next laboratory work, the Milling Cutter Parameters block (ToolParams) will be implemented.',
  },
  {
    number: 7,
    fileName: 'Lab_Report_07.md',
    title: 'Laboratory Work №7',
    subtitle: 'Milling Cutter Parameters (ToolParams)',
    sections: [
      {
        heading: '1. Cutter Specification Structure',
        paragraphs: [
          'The ToolParams component in src/Components/ToolParams/ToolParams.tsx captures the cutting tool specification required for cutting speed V, minute feed Sm = Sz · z · n, and approach/overrun geometry l1, l2.',
          'Inside the universal Card titled "Milling Cutter Parameters", two Autocomplete controls select the Cutter Type (Face Mill, Cylindrical Mill, End Mill, Keyway/Slot Mill, Three-Side Disc Mill) and Cutting Part Material (HSS R6M5, Brazed Carbide, Indexable Coated Carbide, Solid Carbide), followed by numeric inputs for Cutter Diameter D (mm) and Number of Teeth z.',
        ],
      },
      {
        heading: '2. Input Validation on Numeric Controls',
        paragraphs: [
          'Both Cutter Diameter D and Number of Teeth z use type="number" TextFields with slotProps={{ htmlInput: { min: 1 } }} and an onKeyDown guard that calls e.preventDefault() when the "-" key is pressed, preventing invalid negative geometry.',
        ],
        codeSnippet: {
          caption: 'Figure 1 – ToolParams.tsx numeric validation and dictionary binding',
          filePath: 'src/Components/ToolParams/ToolParams.tsx',
          language: 'tsx',
          code: `<Card title="Milling Cutter Parameters">
  <Autocomplete<CutterType>
    disablePortal
    size="small"
    options={cutterTypes}
    value={value.cutterType}
    getOptionLabel={(o) => o.title}
    onChange={(_, newValue) => onChange({ cutterType: newValue, ... })}
    renderInput={(params) => <TextField {...params} label="Cutter Type" />}
  />
  <Autocomplete<ToolMaterial> ... />
  <TextField
    type="number"
    label="Cutter Diameter D (mm)"
    slotProps={{ htmlInput: { min: 1, step: 1 } }}
    onKeyDown={preventMinus}
  />
</Card>`,
        },
      },
    ],
    conclusion:
      'With ToolParams connected below MachineParams, the entire left column of input parameters (workpiece, machine/fixture, and cutter) is complete. In the final laboratory work, cutter visualization, machining parameters, and the automated time standard calculation engine will be finalized.',
  },
  {
    number: 8,
    fileName: 'Lab_Report_08.md',
    title: 'Laboratory Work №8',
    subtitle: 'Tool Visualization, Machining Parameters, and Time Standard Engine',
    sections: [
      {
        heading: '1. Dynamic Tool Visualization (ToolImage)',
        paragraphs: [
          'Column 2 begins with ToolImage (src/Components/ToolImage/ToolImage.tsx), which wraps the custom SVG component Tool from src/icons/Tool/. Rather than showing a static placeholder, the SVG dynamically renders vertical (face/end/slot) or horizontal (cylindrical/disc) cutter geometry along with live dimension callouts for cutter diameter ØD, teeth z, milled length l, approach l1, overrun l2, and cut depth t.',
        ],
      },
      {
        heading: '2. Machining & Time Norm Parameters (ProcessingParams)',
        paragraphs: [
          'Directly beneath ToolImage, ProcessingParams.tsx provides Autocomplete selectors for Milling Type (Rough Plane, Finish Plane, Step/Shoulder, Slot/Keyway, Pocket/Contour) and Surface Roughness Ra (12.5 to 0.8 µm), plus validated numeric fields for Total Allowance h (mm), Depth of Cut t (mm), Operation Number, and optional Servicing/Rest normative overrides (αs, αr %).',
        ],
      },
      {
        heading: '3. Automated Time Standard Calculation Engine (Column 3)',
        paragraphs: [
          'To complete the application in Column 3, src/utils/calculateTimeStandard.ts computes the full milling time standard chain deterministically and feeds TimeNormResults.tsx:',
        ],
        bullets: [
          'Feed per tooth Sz, cutting speed V, clamped spindle RPM n, minute feed Sm = Sz · z · n, and machine power utilization Pc.',
          'Geometric approach l1, overrun l2, total cutter travel L = l + l1 + l2, and total passes i.',
          'Basic machining time To = (L / Sm) · i and auxiliary time Ta = T_clamp + T_handle + T_inspect.',
          'Operative time Top = To + Ta, workplace servicing time Ts, rest & personal needs time Tr, and Piece Time Tp = Top + Ts + Tr.',
          'Piece-Calculation Time Tpc = Tp + Tsu / N, total batch time in minutes/hours, and 8-hour shift output norm.',
        ],
        codeSnippet: {
          caption: 'Figure 1 – Core time standard calculation formulas (src/utils/calculateTimeStandard.ts)',
          filePath: 'src/utils/calculateTimeStandard.ts',
          language: 'ts',
          code: `const basicTimeTo = roundTo((totalTravelMm / Math.max(1, minuteFeedMmMin)) * totalPassesCount, 3);
const auxiliaryTimeTa = roundTo(clampTimeTust + handlingTimeTpereh + inspectionTimeTizm, 3);
const operativeTimeTop = roundTo(basicTimeTo + auxiliaryTimeTa, 3);
const servicingTimeTs = roundTo(operativeTimeTop * (servicingPct / 100), 3);
const restTimeTr = roundTo(operativeTimeTop * (restPct / 100), 3);
const pieceTimeTp = roundTo(operativeTimeTop + servicingTimeTs + restTimeTr, 3);
const pieceCalcTimeTpc = roundTo(pieceTimeTp + setupTeardownTimeTsu / N, 3);`,
        },
      },
    ],
    conclusion:
      'All eight stages of the project are complete. The resulting React + TypeScript + Material UI application provides full automation of time standard calculations for milling operations with live geometry diagrams, JSON save/open persistence, power checks, and an auditable step-by-step formula breakdown.',
  },
];
