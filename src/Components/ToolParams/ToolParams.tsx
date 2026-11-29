import { Autocomplete, Box, TextField } from '@mui/material';
import { FC, KeyboardEvent } from 'react';
import { cutterTypes, toolMaterials } from '../../Dictionaries';
import {
  CalculationInputState,
  CutterType,
  ToolMaterial,
} from '../../types';
import { Card } from '../Card';

export interface ToolParamsProps {
  value: CalculationInputState;
  onChange: (patch: Partial<CalculationInputState>) => void;
}

const preventMinus = (e: KeyboardEvent<HTMLDivElement>) => {
  if (e.key === '-') {
    e.preventDefault();
  }
};

export const ToolParams: FC<ToolParamsProps> = ({ value, onChange }) => {
  return (
    <Card title="Параметры фрезы">
      <Autocomplete<CutterType>
        disablePortal
        size="small"
        options={cutterTypes}
        value={value.cutterType}
        isOptionEqualToValue={(opt, val) => opt.id === val.id}
        getOptionLabel={(o) => o.title}
        onChange={(_, newValue) =>
          onChange({
            cutterType: newValue,
            ...(newValue
              ? {
                  cutterDiameterMm: newValue.defaultDiameter,
                  cutterTeethCount: newValue.defaultTeeth,
                }
              : {}),
          })
        }
        renderInput={(params) => <TextField {...params} label="Тип фрезы" />}
      />

      <Autocomplete<ToolMaterial>
        disablePortal
        size="small"
        options={toolMaterials}
        value={value.toolMaterial}
        isOptionEqualToValue={(opt, val) => opt.id === val.id}
        getOptionLabel={(o) => o.title}
        onChange={(_, newValue) => onChange({ toolMaterial: newValue })}
        renderInput={(params) => (
          <TextField {...params} label="Материал режущей части" />
        )}
      />

      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
        <TextField
          size="small"
          type="number"
          label="Диаметр фрезы D (мм)"
          value={value.cutterDiameterMm || ''}
          slotProps={{ htmlInput: { min: 1, step: 1 } }}
          onKeyDown={preventMinus}
          onChange={(e) =>
            onChange({ cutterDiameterMm: Math.max(0, Number(e.target.value)) })
          }
        />
        <TextField
          size="small"
          type="number"
          label="Число зубьев z"
          value={value.cutterTeethCount || ''}
          slotProps={{ htmlInput: { min: 1, step: 1 } }}
          onKeyDown={preventMinus}
          onChange={(e) =>
            onChange({
              cutterTeethCount: Math.max(0, Math.floor(Number(e.target.value))),
            })
          }
        />
      </Box>
    </Card>
  );
};
