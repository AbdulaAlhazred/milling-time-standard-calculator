# Laboratory Work №1
## Project Creation, Structure, and Interface Configuration

### 1. Goal and Technology Stack
As part of this course, a web application was developed for the topic **"Automation of Time Standard Calculations for Milling Operations"**. The primary objective was to build a clear, engineering-grade user interface allowing technologists to sequentially specify workpiece, machine, fixture, cutting tool, and machining parameters in order to automatically compute milling time standards ($T_o$, $T_a$, $T_{op}$, $T_s$, $T_r$, $T_p$, $T_{su}$, and $T_{pc}$).

The application was built using **React 19** together with **TypeScript**. For the visual interface, the **Material UI (MUI)** component library (`@mui/material`, `@emotion/react`, `@emotion/styled`) and the `clsx` utility library were selected. Using standardized Material UI components accelerated development and ensured consistent styling across all form blocks.

### 2. Dependencies and Workspace Initialization
At the first stage, the workspace was initialized with Vite, React, TypeScript, Material UI, Emotion, and `clsx`. Exact dependency versions are tracked in `package.json`, ensuring reproducible environment setup across workstations.

```json
{
  "dependencies": {
    "@emotion/react": "^11.14.0",
    "@emotion/styled": "^11.14.0",
    "@mui/material": "^7.x",
    "clsx": "^2.1.1",
    "react": "^19.0.1",
    "react-dom": "^19.0.1"
  }
}
```
*Figure 1 – Project dependencies configuration (`package.json`)*

### 3. Modular Project Architecture
Source files inside `src/` are organized into dedicated directories so that UI components, normative dictionaries, custom SVG icons, TypeScript interfaces, and calculation utilities remain strictly separated:

```text
src/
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
```
*Figure 2 – Modular directory structure of `src/`*

In `src/App.tsx`, the `Header` and `Content` components are wrapped inside Material UI's `ThemeProvider` and `Box` container:

```tsx
export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ minHeight: '100vh', backgroundColor: '#F8FAFC' }}>
        <Header
          onOpenCalculation={handleOpenClick}
          onSaveCalculation={handleSaveCalculation}
          onOpenReports={() => setReportsOpen(true)}
        />
        <Content
          input={inputState}
          result={result}
          onChangeInput={handlePatchInput}
          onSelectPreset={handleSelectPreset}
        />
      </Box>
    </ThemeProvider>
  );
}
```
*Figure 3 – Root application composition in `src/App.tsx`*

### Conclusion
As a result of Laboratory Work №1, the project environment, Material UI dependency stack, and modular folder structure were configured. In the next laboratory work, the first functional parameter block — **Workpiece & Batch Parameters (`BlankParams`)** — will be implemented.
