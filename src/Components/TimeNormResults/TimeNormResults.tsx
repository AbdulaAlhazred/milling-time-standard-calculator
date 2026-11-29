import {
  Alert,
  Autocomplete,
  Box,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import { FC } from 'react';
import { calculationPresets } from '../../Dictionaries';
import {
  CalculationInputState,
  PresetExample,
  TimeStandardResult,
} from '../../types';
import { Card } from '../Card';

export interface TimeNormResultsProps {
  input: CalculationInputState;
  result: TimeStandardResult;
  onSelectPreset: (preset: PresetExample) => void;
}

export const TimeNormResults: FC<TimeNormResultsProps> = ({
  input,
  result,
  onSelectPreset,
}) => {
  const totalForBar = result.isReady
    ? Math.max(0.001, result.pieceCalcTimeTpc)
    : 1;

  const pctTo = (result.basicTimeTo / totalForBar) * 100;
  const pctTa = (result.auxiliaryTimeTa / totalForBar) * 100;
  const pctTsr = ((result.servicingTimeTs + result.restTimeTr) / totalForBar) * 100;
  const pctTsu = (result.setupPerPieceMin / totalForBar) * 100;

  return (
    <>
      <Card title="Результаты расчёта норм времени">
        <Autocomplete<PresetExample>
          disablePortal
          size="small"
          options={calculationPresets}
          getOptionLabel={(opt) => opt.name}
          onChange={(_, newPreset) => {
            if (newPreset) {
              onSelectPreset(newPreset);
            }
          }}
          renderInput={(params) => (
            <TextField {...params} label="Загрузить типовой пример расчёта" />
          )}
        />

        {!result.isReady ? (
          <Alert severity="info" sx={{ fontSize: '0.82rem' }}>
            Заполните оставшиеся параметры для расчёта норм времени:{' '}
            {result.missingFields.join(', ')}.
          </Alert>
        ) : (
          <>
            {result.powerExceeded && (
              <Alert severity="warning" sx={{ fontSize: '0.82rem' }}>
                Расчётная мощность резания ({result.requiredPowerKw} кВт)
                превышает номинальную мощность станка (
                {result.machineAvailablePowerKw} кВт). Уменьшите глубину
                резания или выберите более мощный станок.
              </Alert>
            )}

            {/* Primary KPI Pair */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 1.5,
              }}
            >
              <Box
                sx={{
                  p: 1.5,
                  border: '1px solid #E2E8F0',
                  borderRadius: 1.5,
                  backgroundColor: '#F8FAFC',
                }}
              >
                <Typography
                  sx={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 500 }}
                >
                  Штучное время (Tшт)
                </Typography>
                <Typography
                  className="font-mono-num"
                  sx={{
                    fontSize: '1.35rem',
                    fontWeight: 700,
                    color: '#0F172A',
                    mt: 0.25,
                  }}
                >
                  {result.pieceTimeTp.toFixed(3)}{' '}
                  <Typography
                    component="span"
                    sx={{ fontSize: '0.78rem', fontWeight: 500, color: '#475569' }}
                  >
                    мин
                  </Typography>
                </Typography>
              </Box>

              <Box
                sx={{
                  p: 1.5,
                  border: '1px solid #BFDBFE',
                  borderRadius: 1.5,
                  backgroundColor: '#EFF6FF',
                }}
              >
                <Typography
                  sx={{ fontSize: '0.72rem', color: '#1E40AF', fontWeight: 600 }}
                >
                  Штучно-калькуляционное (Tш-к)
                </Typography>
                <Typography
                  className="font-mono-num"
                  sx={{
                    fontSize: '1.35rem',
                    fontWeight: 700,
                    color: '#1D4ED8',
                    mt: 0.25,
                  }}
                >
                  {result.pieceCalcTimeTpc.toFixed(3)}{' '}
                  <Typography
                    component="span"
                    sx={{ fontSize: '0.78rem', fontWeight: 500, color: '#1E40AF' }}
                  >
                    мин
                  </Typography>
                </Typography>
              </Box>
            </Box>

            {/* Batch & Shift Metrics */}
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 1.5,
              }}
            >
              <Box
                sx={{
                  p: 1.25,
                  border: '1px solid #E2E8F0',
                  borderRadius: 1.5,
                }}
              >
                <Typography sx={{ fontSize: '0.72rem', color: '#64748B' }}>
                  Трудоёмкость партии ({input.batchSize} шт.)
                </Typography>
                <Typography
                  className="font-mono-num"
                  sx={{ fontSize: '0.95rem', fontWeight: 600, color: '#0F172A' }}
                >
                  {result.totalBatchTimeMin} мин ({result.totalBatchTimeHours} ч)
                </Typography>
              </Box>
              <Box
                sx={{
                  p: 1.25,
                  border: '1px solid #E2E8F0',
                  borderRadius: 1.5,
                }}
              >
                <Typography sx={{ fontSize: '0.72rem', color: '#64748B' }}>
                  Норма выработки (смена 8 ч)
                </Typography>
                <Typography
                  className="font-mono-num"
                  sx={{ fontSize: '0.95rem', fontWeight: 600, color: '#0F172A' }}
                >
                  {result.shiftOutputPcs} шт. / смена
                </Typography>
              </Box>
            </Box>

            {/* Stacked Composition Bar */}
            <Box>
              <Typography
                sx={{ fontSize: '0.74rem', color: '#475569', mb: 0.75, fontWeight: 500 }}
              >
                Структура нормы времени (% от Tш-к)
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  height: 10,
                  borderRadius: 1,
                  overflow: 'hidden',
                  border: '1px solid #E2E8F0',
                }}
              >
                <Box
                  sx={{ width: `${pctTo}%`, backgroundColor: '#1D4ED8' }}
                  title={`Основное время Tо: ${pctTo.toFixed(1)}%`}
                />
                <Box
                  sx={{ width: `${pctTa}%`, backgroundColor: '#0284C7' }}
                  title={`Вспомогательное время Tв: ${pctTa.toFixed(1)}%`}
                />
                <Box
                  sx={{ width: `${pctTsr}%`, backgroundColor: '#D97706' }}
                  title={`Обслуживание и отдых Tобс+Tотл: ${pctTsr.toFixed(1)}%`}
                />
                <Box
                  sx={{ width: `${pctTsu}%`, backgroundColor: '#475569' }}
                  title={`ПЗ время на деталь Tп-з/N: ${pctTsu.toFixed(1)}%`}
                />
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 1.5,
                  mt: 0.75,
                  fontSize: '0.72rem',
                  color: '#475569',
                }}
              >
                <span>
                  <strong style={{ color: '#1D4ED8' }}>Tо</strong> {pctTo.toFixed(1)}%
                </span>
                <span>
                  <strong style={{ color: '#0284C7' }}>Tв</strong> {pctTa.toFixed(1)}%
                </span>
                <span>
                  <strong style={{ color: '#D97706' }}>Tобс+Tотл</strong> {pctTsr.toFixed(1)}%
                </span>
                <span>
                  <strong style={{ color: '#475569' }}>Tп-з/N</strong> {pctTsu.toFixed(1)}%
                </span>
              </Box>
            </Box>

            <Divider />

            {/* Detailed Time Breakdown Table */}
            <Table size="small" aria-label="Структура нормы времени">
              <TableBody>
                <TableRow>
                  <TableCell sx={{ fontSize: '0.8rem', color: '#334155', pl: 0 }}>
                    Основное (машинное) время, Tо
                  </TableCell>
                  <TableCell
                    align="right"
                    className="font-mono-num"
                    sx={{ fontSize: '0.82rem', fontWeight: 600, pr: 0 }}
                  >
                    {result.basicTimeTo.toFixed(3)} мин
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ fontSize: '0.78rem', color: '#64748B', pl: 1.5 }}>
                    Установка и снятие заготовки (Tуст)
                  </TableCell>
                  <TableCell
                    align="right"
                    className="font-mono-num"
                    sx={{ fontSize: '0.78rem', color: '#475569', pr: 0 }}
                  >
                    {result.clampTimeTust.toFixed(3)} мин
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ fontSize: '0.78rem', color: '#64748B', pl: 1.5 }}>
                    Приёмы управления станком (Tперех)
                  </TableCell>
                  <TableCell
                    align="right"
                    className="font-mono-num"
                    sx={{ fontSize: '0.78rem', color: '#475569', pr: 0 }}
                  >
                    {result.handlingTimeTpereh.toFixed(3)} мин
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ fontSize: '0.78rem', color: '#64748B', pl: 1.5 }}>
                    Контрольные измерения (Tизм)
                  </TableCell>
                  <TableCell
                    align="right"
                    className="font-mono-num"
                    sx={{ fontSize: '0.78rem', color: '#475569', pr: 0 }}
                  >
                    {result.inspectionTimeTizm.toFixed(3)} мин
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ fontSize: '0.8rem', color: '#334155', pl: 0 }}>
                    Вспомогательное время всего, Tв
                  </TableCell>
                  <TableCell
                    align="right"
                    className="font-mono-num"
                    sx={{ fontSize: '0.82rem', fontWeight: 600, pr: 0 }}
                  >
                    {result.auxiliaryTimeTa.toFixed(3)} мин
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ fontSize: '0.8rem', color: '#334155', pl: 0 }}>
                    Оперативное время, Tоп = Tо + Tв
                  </TableCell>
                  <TableCell
                    align="right"
                    className="font-mono-num"
                    sx={{ fontSize: '0.82rem', fontWeight: 600, pr: 0 }}
                  >
                    {result.operativeTimeTop.toFixed(3)} мин
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ fontSize: '0.8rem', color: '#334155', pl: 0 }}>
                    Обслуживание рабочего места, Tобс ({result.servicingPct}%)
                  </TableCell>
                  <TableCell
                    align="right"
                    className="font-mono-num"
                    sx={{ fontSize: '0.82rem', pr: 0 }}
                  >
                    {result.servicingTimeTs.toFixed(3)} мин
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ fontSize: '0.8rem', color: '#334155', pl: 0 }}>
                    Отдых и личные надобности, Tотл ({result.restPct}%)
                  </TableCell>
                  <TableCell
                    align="right"
                    className="font-mono-num"
                    sx={{ fontSize: '0.82rem', pr: 0 }}
                  >
                    {result.restTimeTr.toFixed(3)} мин
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ fontSize: '0.8rem', color: '#334155', pl: 0 }}>
                    Подготовительно-заключительное, Tп-з ({result.setupTeardownTimeTsu} / {input.batchSize})
                  </TableCell>
                  <TableCell
                    align="right"
                    className="font-mono-num"
                    sx={{ fontSize: '0.82rem', pr: 0 }}
                  >
                    {result.setupPerPieceMin.toFixed(3)} мин/шт
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </>
        )}
      </Card>

      {result.isReady && (
        <Card title="Расчётные режимы резания" defaultExpanded={true}>
          <Table size="small" aria-label="Расчётные режимы резания">
            <TableBody>
              <TableRow>
                <TableCell sx={{ fontSize: '0.8rem', pl: 0 }}>
                  Скорость резания (V)
                </TableCell>
                <TableCell align="right" className="font-mono-num" sx={{ fontSize: '0.82rem', fontWeight: 600, pr: 0 }}>
                  {result.cuttingSpeedMMin} м/мин
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ fontSize: '0.8rem', pl: 0 }}>
                  Частота вращения шпинделя (n)
                </TableCell>
                <TableCell align="right" className="font-mono-num" sx={{ fontSize: '0.82rem', fontWeight: 600, pr: 0 }}>
                  {result.spindleRpm} об/мин
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ fontSize: '0.8rem', pl: 0 }}>
                  Подача на зуб (Sz)
                </TableCell>
                <TableCell align="right" className="font-mono-num" sx={{ fontSize: '0.82rem', fontWeight: 600, pr: 0 }}>
                  {result.feedPerToothMm} мм/зуб
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ fontSize: '0.8rem', pl: 0 }}>
                  Минутная подача (Sм)
                </TableCell>
                <TableCell align="right" className="font-mono-num" sx={{ fontSize: '0.82rem', fontWeight: 600, pr: 0 }}>
                  {result.minuteFeedMmMin} мм/мин
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ fontSize: '0.8rem', pl: 0 }}>
                  Врезание и перебег (l₁ / l₂)
                </TableCell>
                <TableCell align="right" className="font-mono-num" sx={{ fontSize: '0.82rem', fontWeight: 600, pr: 0 }}>
                  {result.approachLengthMm} / {result.overrunLengthMm} мм
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ fontSize: '0.8rem', pl: 0 }}>
                  Проходы (по глубине × по ширине)
                </TableCell>
                <TableCell align="right" className="font-mono-num" sx={{ fontSize: '0.82rem', fontWeight: 600, pr: 0 }}>
                  {result.passesCount} × {result.widthPassesCount} = {result.totalPassesCount}
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell sx={{ fontSize: '0.8rem', pl: 0 }}>
                  Потребляемая мощность (Nрез)
                </TableCell>
                <TableCell
                  align="right"
                  className="font-mono-num"
                  sx={{
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    pr: 0,
                    color: result.powerExceeded ? '#DC2626' : '#16A34A',
                  }}
                >
                  {result.requiredPowerKw} кВт ({result.powerUtilizationPct}%)
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Card>
      )}

      {result.isReady && (
        <Card title="Пошаговый расчёт по формулам" defaultExpanded={false}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.25 }}>
            {result.formulaSteps.map((step) => (
              <Box
                key={step.symbol}
                sx={{
                  p: 1,
                  borderRadius: 1,
                  backgroundColor: '#F8FAFC',
                  border: '1px solid #E2E8F0',
                }}
              >
                <Typography sx={{ fontSize: '0.76rem', fontWeight: 600, color: '#0F172A' }}>
                  {step.name} ({step.symbol})
                </Typography>
                <Typography
                  className="font-mono-num"
                  sx={{ fontSize: '0.72rem', color: '#475569', mt: 0.25 }}
                >
                  {step.formula}
                </Typography>
                <Typography
                  className="font-mono-num"
                  sx={{ fontSize: '0.72rem', color: '#64748B' }}
                >
                  = {step.substitution}
                </Typography>
                <Typography
                  className="font-mono-num"
                  sx={{ fontSize: '0.76rem', fontWeight: 600, color: '#1D4ED8', mt: 0.25 }}
                >
                  → {step.result}
                </Typography>
              </Box>
            ))}
          </Box>
        </Card>
      )}
    </>
  );
};
