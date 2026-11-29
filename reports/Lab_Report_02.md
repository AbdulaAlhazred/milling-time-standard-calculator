# Laboratory Work №2
## Workpiece and Batch Parameters (`BlankParams`)

### 1. Purpose of the `BlankParams` Block
After establishing the overall project structure, the first functional block — **"Workpiece & Batch Parameters"** (`BlankParams`) — was implemented. This block allows the user to select the workpiece material and enter geometric and batch parameters: milled surface length $l$ (mm), milling width $B$ (mm), workpiece mass $m$ (kg), and batch size $N$ (pcs). These values directly govern cutting speed $V$, cutter travel $L$, clamping auxiliary time $T_{\text{clamp}}$, and amortized setup time $T_{su} / N$.

To preserve a uniform appearance across all sections, `BlankParams` is placed inside `src/Components/BlankParams/BlankParams.tsx` and wrapped in the universal `Card` component.

### 2. Dictionary Separation and TypeScript Interfaces
To keep reference data separate from JSX markup, workpiece materials and their empirical cutting coefficients ($C_v, q_v, x_v, y_v, u_v, p_v, m, K_m, C_p, S_{z\text{ base}}$) were extracted into `src/Dictionaries/blankMaterials.ts` and typed via the `BlankMaterials` interface and `Material` enum in `src/types/interfaces.ts`.

```ts
import { BlankMaterials, Material } from '../types';

export const blankMaterials: Array<BlankMaterials> = [
  { id: Material.Steel, label: 'Carbon Steel (AISI 1045 / Steel 45)', grade: 'Steel 45 (HB 190)', hardnessHB: 190, ... },
  { id: Material.CastIron, label: 'Gray Cast Iron (EN-GJL-200 / SCh20)', grade: 'SCh20 (HB 190)', hardnessHB: 190, ... },
  { id: Material.Aluminum, label: 'Aluminum Alloy (6061-T6 / D16T)', grade: 'D16T (HB 105)', hardnessHB: 105, ... },
  { id: Material.Copper, label: 'Copper Alloy (C11000 / M1)', grade: 'M1 (HB 85)', hardnessHB: 85, ... },
  { id: Material.StainlessSteel, label: 'Stainless Steel (AISI 321 / 12Cr18Ni10T)', ... },
  { id: Material.Titanium, label: 'Titanium Alloy (Ti-6Al-4V / VT6)', ... },
];
```
*Figure 1 – Workpiece materials dictionary (`src/Dictionaries/blankMaterials.ts`)*

### 3. Material `Autocomplete` and Numeric Fields
Inside `BlankParams.tsx`, Material UI's `Autocomplete` renders the searchable material selector using `options={blankMaterials}` and `getOptionLabel={(opt) => opt.label}`. Numeric `TextField` controls capture milled length $l$, milling width $B$, workpiece mass, and batch size $N$ with `onKeyDown` preventing negative sign input (`"-"`).

```tsx
export const BlankParams: FC<BlankParamsProps> = ({ value, onChange }) => {
  return (
    <Card title="Workpiece & Batch Parameters">
      <Autocomplete<BlankMaterials>
        disablePortal
        size="small"
        options={blankMaterials}
        value={value.material}
        isOptionEqualToValue={(opt, val) => opt.id === val.id}
        getOptionLabel={(opt) => opt.label}
        onChange={(_, newValue) => onChange({ material: newValue })}
        renderInput={(params) => (
          <TextField {...params} label="Workpiece Material" />
        )}
      />
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
        <TextField size="small" type="number" label="Milled Length l (mm)" ... />
        <TextField size="small" type="number" label="Milling Width B (mm)" ... />
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
        <TextField size="small" type="number" label="Workpiece Mass (kg)" ... />
        <TextField size="small" type="number" label="Batch Size N (pcs)" ... />
      </Box>
    </Card>
  );
};
```
*Figure 2 – Implementation of `src/Components/BlankParams/BlankParams.tsx`*

### Conclusion
The `BlankParams` component was implemented and placed first in the left column of `Content`. In the next laboratory work, the top navigation panel (`Header`) will be created.
