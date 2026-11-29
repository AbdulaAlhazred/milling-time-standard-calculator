# Laboratory Work №6
## Machine & Fixture Parameters and Refactoring (`MachineParams`)

### 1. Machine and Fixture Data Structures
Milling cutting regimes and time standards depend directly on machine power limits, spindle RPM range, system rigidity, and workpiece clamping fixture. In `src/types/interfaces.ts`, strong TypeScript enums (`POWER_ID`, `SYSTEM_RIGIDITY_ID`, `FIXTURE_ID`) and interfaces (`MachinePower`, `SystemRigidity`, `FixtureType`) were defined to model each constraint and time norm factor (clamping base time $T_{\text{clamp}}$, mass factor, and setup-teardown time $T_{su}$).

```ts
export enum POWER_ID {
  p0_5 = 'p0_5',
  p5_10 = 'p5_10',
  p10_INF = 'p10_inf',
}

export enum SYSTEM_RIGIDITY_ID {
  Low = 'low',
  Mid = 'mid',
  High = 'high',
}

export enum FIXTURE_ID {
  Vise = 'vise',
  StrapClamps = 'strap_clamps',
  DividingHead = 'dividing_head',
  ModularUSP = 'modular_usp',
  HydraulicChuck = 'hydraulic_chuck',
}
```
*Figure 1 – Equipment enumerations (`src/types/interfaces.ts`)*

### 2. Refactoring Dictionaries Out of JSX
All normative equipment arrays (`power`, `systemRigidity`, `fixtureTypes`) were placed in `src/Dictionaries/machineParams.ts`. `MachineParams.tsx` imports these arrays and binds them to Material UI `Autocomplete` controls using `getOptionLabel={(o) => o.title}`.

```tsx
export const MachineParams: FC<MachineParamsProps> = ({ value, onChange }) => {
  return (
    <Card title="Machine & Fixture Parameters">
      <Autocomplete<MachinePower>
        disablePortal
        size="small"
        options={power}
        value={value.machinePower}
        getOptionLabel={(o) => o.title}
        onChange={(_, newValue) => onChange({ machinePower: newValue })}
        renderInput={(params) => <TextField {...params} label="Machine Power, kW" />}
      />
      <Autocomplete<SystemRigidity> ... />
      <Autocomplete<FixtureType> ... />
    </Card>
  );
};
```
*Figure 2 – Refactored `MachineParams.tsx` component*

### Conclusion
Separating normative equipment data into `src/Dictionaries/machineParams.ts` allows expanding machine and fixture catalogs without altering UI components. In the next laboratory work, **Milling Cutter Parameters (`ToolParams`)** will be created.
