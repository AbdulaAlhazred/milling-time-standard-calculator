# Laboratory Work №8
## Cutting Tool Visualization, Machining Parameters, and Time Standard Engine

### 1. Dynamic Cutting Tool Diagram (`ToolImage`)
In the second column of `Content`, `ToolImage` (`src/Components/ToolImage/ToolImage.tsx`) wraps the custom scalable SVG component `Tool` from `src/icons/Tool/Tool.tsx`. It dynamically switches between vertical spindle cutters (face mill, end mill, slot mill) and horizontal arbor cutters (cylindrical slab mill, disc mill) while rendering live dimension callouts for diameter $\varnothing D$, tooth count $z$, milled length $l$, approach $l_1$, overrun $l_2$, and cut depth $t$.

### 2. Machining & Time Norm Parameters (`ProcessingParams`)
Directly beneath `ToolImage`, `ProcessingParams.tsx` provides:
- `Milling Type` (`Autocomplete` from `millingTypes`);
- `Total Allowance h (mm)` and `Depth of Cut t (mm)` (validated numeric `TextField`s);
- `Surface Roughness Ra, µm` (`Autocomplete` from `roughnessOptions`);
- `Operation Number` (numeric `TextField`);
- Optional overrides for `Servicing Allowance αs (%)` and `Rest & Needs αr (%)`.

### 3. Automated Time Standard Calculation Engine (`TimeNormResults`)
The third column (`TimeNormResults.tsx`) consumes deterministic outputs from `src/utils/calculateTimeStandard.ts`:

$$S_m = S_z \cdot z \cdot n, \quad L = l + l_1 + l_2, \quad i = \left\lceil \frac{h}{t} \right\rceil \cdot i_{\text{width}}$$

$$T_o = \frac{L}{S_m} \cdot i, \quad T_a = T_{\text{clamp}} + T_{\text{handle}} + T_{\text{inspect}}, \quad T_{op} = T_o + T_a$$

$$T_p = T_{op} \cdot \left(1 + \frac{\alpha_s + \alpha_r}{100}\right), \quad T_{pc} = T_p + \frac{T_{su}}{N}$$

```ts
const basicTimeTo = roundTo((totalTravelMm / Math.max(1, minuteFeedMmMin)) * totalPassesCount, 3);
const auxiliaryTimeTa = roundTo(clampTimeTust + handlingTimeTpereh + inspectionTimeTizm, 3);
const operativeTimeTop = roundTo(basicTimeTo + auxiliaryTimeTa, 3);
const servicingTimeTs = roundTo(operativeTimeTop * (servicingPct / 100), 3);
const restTimeTr = roundTo(operativeTimeTop * (restPct / 100), 3);
const pieceTimeTp = roundTo(operativeTimeTop + servicingTimeTs + restTimeTr, 3);
const pieceCalcTimeTpc = roundTo(pieceTimeTp + setupTeardownTimeTsu / N, 3);
```
*Figure 1 – Core time standard calculation formulas (`src/utils/calculateTimeStandard.ts`)*

The results column displays Piece Time ($T_p$), Piece-Calculation Time ($T_{pc}$), total batch hours, 8-hour shift output norm, power utilization validation ($P_c \le P_{\text{machine}}$), a stacked percentage bar, a detailed time breakdown table, and a collapsible Formula Audit Trail.

### Conclusion
All eight laboratory stages are complete. The finished React + TypeScript + Material UI application automates cutting regime and time standard calculations for milling operations with dynamic SVG blueprints, JSON save/open persistence, and complete documentation.
