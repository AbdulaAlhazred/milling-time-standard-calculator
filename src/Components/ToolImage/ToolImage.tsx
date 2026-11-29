import { Box, Typography } from '@mui/material';
import { FC } from 'react';
import { Tool } from '../../icons';
import { CalculationInputState, TimeStandardResult } from '../../types';
import { Card } from '../Card';
import { useStyles } from './useStyles';

export interface ToolImageProps {
  input: CalculationInputState;
  result: TimeStandardResult;
}

export const ToolImage: FC<ToolImageProps> = ({ input, result }) => {
  const classes = useStyles();

  return (
    <Card
      title="Пример режущего инструмента и схема хода"
      classes={{ content: classes.imag }}
    >
      <Tool
        width={340}
        height={235}
        cutterTypeId={input.cutterType?.id}
        diameterMm={input.cutterDiameterMm || 100}
        teethCount={input.cutterTeethCount || 6}
        surfaceLengthMm={input.surfaceLengthMm || 0}
        approachMm={result.isReady ? result.approachLengthMm : 0}
        overrunMm={result.isReady ? result.overrunLengthMm : 0}
        depthMm={input.depthOfCutMm || 0}
      />
      <Box
        sx={{
          mt: 1.5,
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          gap: 1,
          px: 0.5,
          color: '#475569',
          fontSize: '0.78rem',
        }}
      >
        <span>
          Инструмент:{' '}
          <strong style={{ color: '#0F172A' }}>
            {input.cutterType ? input.cutterType.title : 'Не выбран'}
          </strong>
        </span>
        <Typography
          component="span"
          className="font-mono-num"
          sx={{ fontSize: '0.78rem', color: '#1D4ED8', fontWeight: 600 }}
        >
          {result.isReady ? `L = ${result.totalTravelMm} мм` : 'L = —'}
        </Typography>
      </Box>
    </Card>
  );
};
