# Laboratory Work №5
## Accordion Card Component and Custom SVG Icons (`Card` & `icons`)

### 1. Universal Collapsible `Card` Component
Because the milling time standard calculator contains multiple dense engineering sections, each parameter and result block must be collapsible so users can focus on active inputs. To avoid duplicating accordion markup across components, a universal `Card` wrapper was created in `src/Components/Card/` using Material UI's `Accordion`, `AccordionSummary`, and `AccordionDetails` combined with `clsx`.

```ts
import { ReactNode } from 'react';

export interface CardClasses {
  container?: string;
  title?: string;
  content?: string;
}

export interface CardProps {
  title: string;
  children?: ReactNode;
  defaultExpanded?: boolean;
  classes?: CardClasses;
}
```
*Figure 1 – `CardProps` interface (`src/Components/Card/types.ts`)*

```tsx
export const Card: FC<CardProps> = (props) => {
  const { classes: outerClasses, children, title, defaultExpanded = true } = props;
  const classes = useStyles();

  return (
    <Accordion
      className={clsx(classes.card, outerClasses?.container)}
      defaultExpanded={defaultExpanded}
      disableGutters
    >
      <AccordionSummary expandIcon={<ExpandMore />} aria-controls="panel-content">
        <span className={clsx(classes.title, outerClasses?.title)}>{title}</span>
      </AccordionSummary>
      <AccordionDetails className={clsx(classes.cardContent, outerClasses?.content)}>
        {children}
      </AccordionDetails>
    </Accordion>
  );
};
```
*Figure 2 – Universal Accordion `Card` component (`src/Components/Card/Card.tsx`)*

### 2. Custom SVG Icon Catalog (`src/icons/`)
A dedicated `src/icons/` directory stores reusable vector components:
- `src/icons/ExpandMore/ExpandMore.tsx` — crisp vector chevron passed into `AccordionSummary`'s `expandIcon` prop, automatically rotated by Material UI on expand/collapse.
- `src/icons/Tool/Tool.tsx` — scalable engineering blueprint SVG used by `ToolImage`.

### Conclusion
All blocks in `Content` now share a unified collapsible `Card` shell and custom SVG icons. In the next laboratory work, **Machine & Fixture Parameters (`MachineParams`)** will be implemented along with dictionary refactoring.
