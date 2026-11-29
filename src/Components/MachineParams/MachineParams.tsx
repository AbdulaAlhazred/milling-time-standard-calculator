import { Autocomplete, TextField } from '@mui/material';
import { FC } from 'react';
import { fixtureTypes, power, systemRigidity } from '../../Dictionaries';
import {
  CalculationInputState,
  FixtureType,
  MachinePower,
  SystemRigidity,
} from '../../types';
import { Card } from '../Card';

export interface MachineParamsProps {
  value: CalculationInputState;
  onChange: (patch: Partial<CalculationInputState>) => void;
}

export const MachineParams: FC<MachineParamsProps> = ({ value, onChange }) => {
  return (
    <Card title="Параметры станка и оснастки">
      <Autocomplete<MachinePower>
        disablePortal
        size="small"
        options={power}
        value={value.machinePower}
        isOptionEqualToValue={(opt, val) => opt.id === val.id}
        getOptionLabel={(o) => o.title}
        onChange={(_, newValue) => onChange({ machinePower: newValue })}
        renderInput={(params) => (
          <TextField {...params} label="Мощность станка, кВт" />
        )}
      />
      <Autocomplete<SystemRigidity>
        disablePortal
        size="small"
        options={systemRigidity}
        value={value.systemRigidity}
        isOptionEqualToValue={(opt, val) => opt.id === val.id}
        getOptionLabel={(o) => o.title}
        onChange={(_, newValue) => onChange({ systemRigidity: newValue })}
        renderInput={(params) => (
          <TextField {...params} label="Жёсткость системы заготовка–приспособление" />
        )}
      />
      <Autocomplete<FixtureType>
        disablePortal
        size="small"
        options={fixtureTypes}
        value={value.fixtureType}
        isOptionEqualToValue={(opt, val) => opt.id === val.id}
        getOptionLabel={(o) => o.title}
        onChange={(_, newValue) => onChange({ fixtureType: newValue })}
        renderInput={(params) => (
          <TextField {...params} label="Тип станочного приспособления" />
        )}
      />
    </Card>
  );
};
