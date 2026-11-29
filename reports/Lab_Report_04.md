# Laboratory Work №4
## Content Container and Three-Column Layout (`Content`)

### 1. Purpose of the `Content` Container
After building the `Header` bar, the main workspace area was organized via the `Content` component inside `src/Components/Content/`. `Content` serves as the structural grid under the fixed `AppBar` and distributes all functional cards across three columns:
- **Column 1 (Left)**: `BlankParams`, `MachineParams`, `ToolParams`;
- **Column 2 (Middle)**: `ToolImage`, `ProcessingParams`;
- **Column 3 (Right)**: `TimeNormResults`.

### 2. Style Separation via `useStyles.ts`
To avoid duplicating layout rules across columns, container and column CSS classes are exported from `src/Components/Content/useStyles.ts` and styled in `src/index.css` with a 3-column CSS Grid, `16px` gap, and `margin-top: 64px` to clear the fixed header.

```ts
export const useStyles = () => ({
  conteiner: 'milling-content-container',
  column: 'milling-content-column',
});
```
*Figure 1 – Layout style hook (`src/Components/Content/useStyles.ts`)*

```tsx
export const Content: FC<ContentProps> = ({
  input,
  result,
  onChangeInput,
  onSelectPreset,
}) => {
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
        <TimeNormResults
          input={input}
          result={result}
          onSelectPreset={onSelectPreset}
        />
      </Box>
    </Box>
  );
};
```
*Figure 2 – Three-column workspace composition (`src/Components/Content/Content.tsx`)*

### Conclusion
The `Content` container cleanly separates input parameters, tool visualization, and time standard calculation outputs into three responsive columns. In the next laboratory work, the universal collapsible `Card` component and custom SVG icons will be implemented.
