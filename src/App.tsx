/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Alert,
  Box,
  createTheme,
  Snackbar,
  ThemeProvider,
} from '@mui/material';
import { ChangeEvent, useMemo, useRef, useState } from 'react';
import { Content, Header, ReportsModal } from './Components';
import { calculationPresets } from './Dictionaries';
import { CalculationInputState, PresetExample } from './types';
import { calculateTimeStandard } from './utils/calculateTimeStandard';

const theme = createTheme({
  typography: {
    fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  palette: {
    primary: {
      main: '#1D4ED8',
    },
    background: {
      default: '#F8FAFC',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#0F172A',
      secondary: '#475569',
    },
  },
  shape: {
    borderRadius: 6,
  },
});

export default function App() {
  const [inputState, setInputState] = useState<CalculationInputState>(
    calculationPresets[0].inputs
  );
  const [reportsOpen, setReportsOpen] = useState(false);
  const [notice, setNotice] = useState<{
    message: string;
    severity: 'success' | 'error';
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const result = useMemo(
    () => calculateTimeStandard(inputState),
    [inputState]
  );

  const handlePatchInput = (patch: Partial<CalculationInputState>) => {
    setInputState((prev) => ({ ...prev, ...patch }));
  };

  const handleSelectPreset = (preset: PresetExample) => {
    setInputState(preset.inputs);
    setNotice({
      message: `Загружен пример: ${preset.name}`,
      severity: 'success',
    });
  };

  const handleSaveCalculation = () => {
    const payload = {
      topic: 'Автоматизация расчёта норм времени при фрезерных операциях',
      exportedAt: new Date().toISOString(),
      inputs: inputState,
      result,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `milling-time-norm-op${inputState.operationNumber || 10}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setNotice({
      message: 'Расчёт экспортирован в JSON.',
      severity: 'success',
    });
  };

  const handleOpenClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed && parsed.inputs && typeof parsed.inputs === 'object') {
          setInputState((prev) => ({ ...prev, ...parsed.inputs }));
          setNotice({
            message: `Открыт расчёт из файла ${file.name}`,
            severity: 'success',
          });
        } else {
          setNotice({
            message: 'Некорректная структура файла расчёта.',
            severity: 'error',
          });
        }
      } catch {
        setNotice({
          message: 'Не удалось прочитать выбранный JSON-файл.',
          severity: 'error',
        });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ minHeight: '100vh', backgroundColor: '#F8FAFC' }}>
        <Header
          onOpenCalculation={handleOpenClick}
          onSaveCalculation={handleSaveCalculation}
          onOpenReports={() => setReportsOpen(true)}
        />
        <Content
          input={inputState}
          result={result}
          onChangeInput={handlePatchInput}
          onSelectPreset={handleSelectPreset}
        />

        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />

        <ReportsModal
          open={reportsOpen}
          onClose={() => setReportsOpen(false)}
        />

        <Snackbar
          open={notice !== null}
          autoHideDuration={3200}
          onClose={() => setNotice(null)}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          {notice ? (
            <Alert
              onClose={() => setNotice(null)}
              severity={notice.severity}
              variant="filled"
              sx={{ width: '100%' }}
            >
              {notice.message}
            </Alert>
          ) : undefined}
        </Snackbar>
      </Box>
    </ThemeProvider>
  );
}
