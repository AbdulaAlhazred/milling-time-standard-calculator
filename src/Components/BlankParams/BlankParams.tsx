import { Autocomplete, Box, TextField } from '@mui/material';
import { FC, KeyboardEvent } from 'react';
import { blankMaterials } from '../../Dictionaries';
import { BlankMaterials, CalculationInputState } from '../../types';
import { Card } from '../Card';

export interface BlankParamsProps {
  value: CalculationInputState;
  onChange: (patch: Partial<CalculationInputState>) => void;
}

const preventMinus = (e: KeyboardEvent<HTMLDivElement>) => {
  if (e.key === '-') {
    e.preventDefault();
  }
};

export const BlankParams: FC<BlankParamsProps> = ({ value, onChange }) => {
  return (
    <Card title="Параметры заготовки и партии">
      <Autocomplete<BlankMaterials>
        disablePortal
        size="small"
        options={blankMaterials}
        value={value.material}
        isOptionEqualToValue={(opt, val) => opt.id === val.id}
        getOptionLabel={(opt) => opt.label}
        onChange={(_, newValue) => onChange({ material: newValue })}
        renderInput={(params) => (
          <TextField {...params} label="Материал заготовки" />
        )}
      />

      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
        <TextField
          size="small"
          type="number"
          label="Длина обработки l (мм)"
          value={value.surfaceLengthMm || ''}
          slotProps={{ htmlInput: { min: 1, step: 1 } }}
          onKeyDown={preventMinus}
          onChange={(e) =>
            onChange({ surfaceLengthMm: Math.max(0, Number(e.target.value)) })
          }
        />
        <TextField
          size="small"
          type="number"
          label="Ширина фрезерования B (мм)"
          value={value.millingWidthMm || ''}
          slotProps={{ htmlInput: { min: 1, step: 1 } }}
          onKeyDown={preventMinus}
          onChange={(e) =>
            onChange({ millingWidthMm: Math.max(0, Number(e.target.value)) })
          }
        />
      </Box>

      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
        <TextField
          size="small"
          type="number"
          label="Масса заготовки (кг)"
          value={value.workpieceMassKg || ''}
          slotProps={{ htmlInput: { min: 0.1, step: 0.5 } }}
          onKeyDown={preventMinus}
          onChange={(e) =>
            onChange({ workpieceMassKg: Math.max(0, Number(e.target.value)) })
          }
        />
        <TextField
          size="small"
          type="number"
          label="Размер партии N (шт.)"
          value={value.batchSize || ''}
          slotProps={{ htmlInput: { min: 1, step: 1 } }}
          onKeyDown={preventMinus}
          onChange={(e) =>
            onChange({
              batchSize: Math.max(0, Math.floor(Number(e.target.value))),
            })
          }
        />
      </Box>
    </Card>
  );
};
