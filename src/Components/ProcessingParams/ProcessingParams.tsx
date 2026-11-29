import { Autocomplete, Box, TextField } from '@mui/material';
import { FC, KeyboardEvent } from 'react';
import { millingTypes, roughnessOptions } from '../../Dictionaries';
import {
  CalculationInputState,
  MillingOperationType,
  RoughnessOption,
} from '../../types';
import { Card } from '../Card';

export interface ProcessingParamsProps {
  value: CalculationInputState;
  onChange: (patch: Partial<CalculationInputState>) => void;
}

const preventMinus = (e: KeyboardEvent<HTMLDivElement>) => {
  if (e.key === '-') {
    e.preventDefault();
  }
};

export const ProcessingParams: FC<ProcessingParamsProps> = ({
  value,
  onChange,
}) => {
  return (
    <Card title="Параметры обработки и нормирования">
      <Autocomplete<MillingOperationType>
        disablePortal
        size="small"
        options={millingTypes}
        value={value.millingType}
        isOptionEqualToValue={(opt, val) => opt.id === val.id}
        getOptionLabel={(o) => o.title}
        onChange={(_, newValue) =>
          onChange({
            millingType: newValue,
            ...(newValue ? { depthOfCutMm: newValue.recommendedDepth } : {}),
          })
        }
        renderInput={(params) => (
          <TextField {...params} label="Тип фрезерования" />
        )}
      />

      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
        <TextField
          size="small"
          type="number"
          label="Общий припуск h (мм)"
          value={value.totalAllowanceMm || ''}
          slotProps={{ htmlInput: { min: 0.1, step: 0.5 } }}
          onKeyDown={preventMinus}
          onChange={(e) =>
            onChange({ totalAllowanceMm: Math.max(0, Number(e.target.value)) })
          }
        />
        <TextField
          size="small"
          type="number"
          label="Глубина фрезерования t (мм)"
          value={value.depthOfCutMm || ''}
          slotProps={{ htmlInput: { min: 0.1, step: 0.5 } }}
          onKeyDown={preventMinus}
          onChange={(e) =>
            onChange({ depthOfCutMm: Math.max(0, Number(e.target.value)) })
          }
        />
      </Box>

      <Autocomplete<RoughnessOption>
        disablePortal
        size="small"
        options={roughnessOptions}
        value={value.roughness}
        isOptionEqualToValue={(opt, val) => opt.value === val.value}
        getOptionLabel={(o) => o.label}
        onChange={(_, newValue) => onChange({ roughness: newValue })}
        renderInput={(params) => (
          <TextField {...params} label="Шероховатость поверхности Ra, мкм" />
        )}
      />

      <TextField
        size="small"
        type="number"
        label="Номер операции"
        value={value.operationNumber || ''}
        slotProps={{ htmlInput: { min: 0, step: 5 } }}
        onKeyDown={preventMinus}
        onChange={(e) =>
          onChange({
            operationNumber: Math.max(0, Math.floor(Number(e.target.value))),
          })
        }
      />

      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
        <TextField
          size="small"
          type="number"
          label="Обслуживание αобс (%)"
          placeholder={
            value.machinePower ? `${value.machinePower.servicingPct}` : '6.0'
          }
          value={
            value.servicingPctOverride !== null
              ? value.servicingPctOverride
              : ''
          }
          slotProps={{ htmlInput: { min: 0, max: 30, step: 0.5 } }}
          onKeyDown={preventMinus}
          onChange={(e) =>
            onChange({
              servicingPctOverride:
                e.target.value === '' ? null : Math.max(0, Number(e.target.value)),
            })
          }
        />
        <TextField
          size="small"
          type="number"
          label="Отдых и личн. нужды αотл (%)"
          placeholder={value.machinePower ? `${value.machinePower.restPct}` : '5.0'}
          value={value.restPctOverride !== null ? value.restPctOverride : ''}
          slotProps={{ htmlInput: { min: 0, max: 30, step: 0.5 } }}
          onKeyDown={preventMinus}
          onChange={(e) =>
            onChange({
              restPctOverride:
                e.target.value === '' ? null : Math.max(0, Number(e.target.value)),
            })
          }
        />
      </Box>
    </Card>
  );
};
