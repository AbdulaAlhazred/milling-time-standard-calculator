import { Box } from '@mui/material';
import { FC } from 'react';
import {
  CalculationInputState,
  PresetExample,
  TimeStandardResult,
} from '../../types';
import { BlankParams } from '../BlankParams';
import { MachineParams } from '../MachineParams';
import { ProcessingParams } from '../ProcessingParams';
import { TimeNormResults } from '../TimeNormResults';
import { ToolImage } from '../ToolImage';
import { ToolParams } from '../ToolParams';
import { useStyles } from './useStyles';

export interface ContentProps {
  input: CalculationInputState;
  result: TimeStandardResult;
  onChangeInput: (patch: Partial<CalculationInputState>) => void;
  onSelectPreset: (preset: PresetExample) => void;
}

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
