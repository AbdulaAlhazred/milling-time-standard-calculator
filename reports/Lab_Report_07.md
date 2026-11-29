# Laboratory Work №7
## Milling Cutter Parameters (`ToolParams`)

### 1. Cutter Types and Tool Material Dictionaries
To calculate cutting speed $V$, minute feed $S_m = S_z \cdot z \cdot n$, and approach length $l_1$, the application must capture the milling cutter type, cutting part material, diameter $D$ (mm), and number of teeth $z$. These reference lists are stored in `src/Dictionaries/toolParams.ts` (`cutterTypes` and `toolMaterials`).

### 2. `ToolParams.tsx` and Negative-Input Prevention
Inside `src/Components/ToolParams/ToolParams.tsx`, the universal `Card` titled **"Milling Cutter Parameters"** contains two `Autocomplete` dropdowns (`Cutter Type` and `Cutting Part Material`) followed by two numeric `TextField` inputs (`Cutter Diameter D (mm)` and `Number of Teeth z`).

Both numeric fields enforce `min: 1` via `slotProps={{ htmlInput: { min: 1, step: 1 } }}` and block typing the minus sign (`"-"`) via `onKeyDown`:

```tsx
const preventMinus = (e: KeyboardEvent<HTMLDivElement>) => {
  if (e.key === '-') {
    e.preventDefault();
  }
};

export const ToolParams: FC<ToolParamsProps> = ({ value, onChange }) => {
  return (
    <Card title="Milling Cutter Parameters">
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
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
        <TextField
          size="small"
          type="number"
          label="Cutter Diameter D (mm)"
          slotProps={{ htmlInput: { min: 1, step: 1 } }}
          onKeyDown={preventMinus}
        />
        <TextField
          size="small"
          type="number"
          label="Number of Teeth z"
          slotProps={{ htmlInput: { min: 1, step: 1 } }}
          onKeyDown={preventMinus}
        />
      </Box>
    </Card>
  );
};
```
*Figure 1 – Implementation of `src/Components/ToolParams/ToolParams.tsx`*

### Conclusion
With `ToolParams` added beneath `MachineParams`, the left column of `Content` is complete. In the final laboratory work, tool visualization, machining parameters, and the automated time standard calculation engine will be implemented.
