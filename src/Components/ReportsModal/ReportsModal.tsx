import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  List,
  ListItemButton,
  ListItemText,
  Typography,
} from '@mui/material';
import { FC, useState } from 'react';
import { LabReportData, labReports } from '../../Dictionaries/labReports';

export interface ReportsModalProps {
  open: boolean;
  onClose: () => void;
}

function reportToMarkdown(report: LabReportData): string {
  const lines: string[] = [
    `# ${report.title}`,
    `## ${report.subtitle}`,
    '',
  ];
  for (const sec of report.sections) {
    lines.push(`### ${sec.heading}`, '');
    for (const p of sec.paragraphs) {
      lines.push(p, '');
    }
    if (sec.bullets) {
      for (const b of sec.bullets) {
        lines.push(`- ${b}`);
      }
      lines.push('');
    }
    if (sec.codeSnippet) {
      lines.push(
        `\`\`\`${sec.codeSnippet.language}`,
        sec.codeSnippet.code,
        '```',
        `*${sec.codeSnippet.caption}*`,
        ''
      );
    }
  }
  lines.push('### Conclusion', '', report.conclusion, '');
  return lines.join('\n');
}

export const ReportsModal: FC<ReportsModalProps> = ({ open, onClose }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const activeReport = labReports[selectedIndex];

  const handleDownloadMarkdown = () => {
    const md = reportToMarkdown(activeReport);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = activeReport.fileName;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadAllMarkdown = () => {
    const combined = labReports.map(reportToMarkdown).join('\n---\n\n');
    const blob = new Blob([combined], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'All_8_Lab_Reports_Milling_Time_Standards.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="lg" fullWidth>
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          borderBottom: '1px solid #E2E8F0',
          py: 1.5,
        }}
      >
        <Box>
          <Typography sx={{ fontWeight: 700, fontSize: '1.05rem', color: '#0F172A' }}>
            Лабораторные отчёты (1–8) — Нормирование фрезерных операций
          </Typography>
          <Typography sx={{ fontSize: '0.78rem', color: '#64748B' }}>
            Структурированная документация по 8 этапам разработки (сохранена в каталоге /reports/)
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1, flexShrink: 0 }}>
          <Button
            size="small"
            variant="outlined"
            onClick={handleDownloadMarkdown}
            sx={{ textTransform: 'none', whiteSpace: 'nowrap' }}
          >
            Скачать ЛР №{activeReport.number} (.md)
          </Button>
          <Button
            size="small"
            variant="contained"
            onClick={handleDownloadAllMarkdown}
            sx={{ textTransform: 'none', whiteSpace: 'nowrap', backgroundColor: '#1D4ED8' }}
          >
            Скачать все 8 (.md)
          </Button>
          <Button
            size="small"
            onClick={onClose}
            sx={{ textTransform: 'none', color: '#475569' }}
          >
            Закрыть
          </Button>
        </Box>
      </DialogTitle>

      <DialogContent sx={{ p: 0, display: 'flex', minHeight: 540, maxHeight: '75vh' }}>
        <Box
          sx={{
            width: 265,
            flexShrink: 0,
            borderRight: '1px solid #E2E8F0',
            backgroundColor: '#F8FAFC',
            overflowY: 'auto',
          }}
        >
          <List disablePadding>
            {labReports.map((rep, idx) => (
              <ListItemButton
                key={rep.number}
                selected={idx === selectedIndex}
                onClick={() => setSelectedIndex(idx)}
                sx={{
                  borderBottom: '1px solid #E2E8F0',
                  py: 1.25,
                  px: 2,
                  '&.Mui-selected': {
                    backgroundColor: '#EFF6FF',
                    color: '#1D4ED8',
                  },
                }}
              >
                <ListItemText
                  primary={rep.title}
                  secondary={rep.subtitle}
                  slotProps={{
                    primary: { sx: { fontSize: '0.82rem', fontWeight: 600 } },
                    secondary: { sx: { fontSize: '0.74rem' }, noWrap: true },
                  }}
                />
              </ListItemButton>
            ))}
          </List>
        </Box>

        <Box sx={{ flex: 1, p: 3, overflowY: 'auto', backgroundColor: '#FFFFFF' }}>
          <Typography
            sx={{ fontSize: '0.85rem', fontWeight: 600, color: '#1D4ED8', mb: 0.25 }}
          >
            {activeReport.title}
          </Typography>
          <Typography
            sx={{ fontSize: '1.35rem', fontWeight: 700, color: '#0F172A', mb: 2 }}
          >
            {activeReport.subtitle}
          </Typography>
          <Divider sx={{ mb: 2.5 }} />

          {activeReport.sections.map((section) => (
            <Box key={section.heading} sx={{ mb: 3 }}>
              <Typography
                sx={{ fontSize: '1rem', fontWeight: 600, color: '#0F172A', mb: 1 }}
              >
                {section.heading}
              </Typography>
              {section.paragraphs.map((p, i) => (
                <Typography
                  key={i}
                  sx={{
                    fontSize: '0.9rem',
                    lineHeight: 1.65,
                    color: '#334155',
                    mb: 1.25,
                  }}
                >
                  {p}
                </Typography>
              ))}
              {section.bullets && (
                <Box component="ul" sx={{ pl: 2.5, mb: 1.5, color: '#334155' }}>
                  {section.bullets.map((b, i) => (
                    <Typography
                      component="li"
                      key={i}
                      sx={{ fontSize: '0.88rem', lineHeight: 1.6, mb: 0.5 }}
                    >
                      {b}
                    </Typography>
                  ))}
                </Box>
              )}
              {section.codeSnippet && (
                <Box sx={{ mt: 1.5, mb: 1 }}>
                  <Box
                    sx={{
                      backgroundColor: '#0F172A',
                      color: '#E2E8F0',
                      borderRadius: 1.5,
                      overflow: 'hidden',
                      border: '1px solid #1E293B',
                    }}
                  >
                    <Box
                      sx={{
                        px: 1.5,
                        py: 0.75,
                        backgroundColor: '#1E293B',
                        fontSize: '0.74rem',
                        color: '#94A3B8',
                        fontFamily: 'JetBrains Mono, monospace',
                      }}
                    >
                      {section.codeSnippet.filePath}
                    </Box>
                    <Box
                      component="pre"
                      sx={{
                        m: 0,
                        p: 1.5,
                        fontSize: '0.78rem',
                        lineHeight: 1.5,
                        overflowX: 'auto',
                        fontFamily: 'JetBrains Mono, monospace',
                      }}
                    >
                      <code>{section.codeSnippet.code}</code>
                    </Box>
                  </Box>
                  <Typography
                    sx={{
                      mt: 0.75,
                      fontSize: '0.78rem',
                      color: '#64748B',
                      textAlign: 'center',
                      fontStyle: 'italic',
                    }}
                  >
                    {section.codeSnippet.caption}
                  </Typography>
                </Box>
              )}
            </Box>
          ))}

          <Divider sx={{ my: 2 }} />
          <Typography sx={{ fontSize: '0.92rem', fontWeight: 600, color: '#0F172A', mb: 0.5 }}>
            Заключение
          </Typography>
          <Typography sx={{ fontSize: '0.9rem', lineHeight: 1.65, color: '#334155' }}>
            {activeReport.conclusion}
          </Typography>
        </Box>
      </DialogContent>
    </Dialog>
  );
};
