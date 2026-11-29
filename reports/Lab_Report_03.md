# Laboratory Work №3
## Application Header Component (`Header`)

### 1. Creating the `Header` Component
Following the creation of workpiece parameters, the top navigation bar — component `Header` — was implemented inside `src/Components/Header/`. It displays the application title **"Automation of Time Standard Calculations for Milling Operations"** and provides controls to open a saved calculation, export the current calculation as JSON, and view the 8 laboratory reports.

The `Header` directory contains:
- `Header.tsx` — main functional component;
- `types.ts` — `MenuItem` and `HeaderProps` interfaces;
- `index.ts` — barrel export file.

### 2. Material UI `AppBar`, `Toolbar`, and `menuItems` Mapping
The panel is built with `AppBar`, `Toolbar`, `Typography`, `Box`, and `Button` from `@mui/material`. Setting `flexGrow: 1` on `Typography` causes the title to occupy available horizontal space and aligns action buttons cleanly on the right side.

```ts
export interface MenuItem {
  id: 'openFile' | 'saveFile' | 'reports';
  title: string;
}

export interface HeaderProps {
  onOpenCalculation: () => void;
  onSaveCalculation: () => void;
  onOpenReports: () => void;
}
```
*Figure 1 – `MenuItem` and `HeaderProps` type definitions (`src/Components/Header/types.ts`)*

Rather than writing repetitive button elements manually, a typed `menuItems` array is iterated using `.map()`:

```tsx
const menuItems: Array<MenuItem> = [
  { id: 'openFile', title: 'Open Calculation' },
  { id: 'saveFile', title: 'Save Calculation' },
  { id: 'reports', title: '8 Lab Reports' },
];

export const Header: FC<HeaderProps> = ({
  onOpenCalculation,
  onSaveCalculation,
  onOpenReports,
}) => {
  return (
    <AppBar component="nav" position="fixed" elevation={0}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Automation of Time Standard Calculations for Milling Operations
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {menuItems.map((mi) => (
            <Button key={mi.id} onClick={() => handleMenuClick(mi.id)}>
              {mi.title}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
};
```
*Figure 2 – Implementation of `src/Components/Header/Header.tsx`*

### Conclusion
The persistent `Header` component was connected in `App.tsx` above `Content`, giving users immediate access to file persistence and course reports. In the next laboratory work, the main `Content` workspace container will be built.
