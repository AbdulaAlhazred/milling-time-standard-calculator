import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material';
import { FC } from 'react';
import { HeaderProps, MenuItem } from './types';

const menuItems: Array<MenuItem> = [
  { id: 'openFile', title: 'Открыть расчёт' },
  { id: 'saveFile', title: 'Сохранить расчёт' },
  { id: 'reports', title: '8 отчётов' },
];

export const Header: FC<HeaderProps> = ({
  onOpenCalculation,
  onSaveCalculation,
  onOpenReports,
}) => {
  const handleMenuClick = (id: MenuItem['id']) => {
    if (id === 'openFile') {
      onOpenCalculation();
    } else if (id === 'saveFile') {
      onSaveCalculation();
    } else if (id === 'reports') {
      onOpenReports();
    }
  };

  return (
    <AppBar
      component="nav"
      position="fixed"
      elevation={0}
      sx={{
        backgroundColor: '#0F172A',
        borderBottom: '1px solid #1E293B',
        height: 64,
        justifyContent: 'center',
      }}
    >
      <Toolbar
        sx={{
          maxWidth: 1520,
          width: '100%',
          mx: 'auto',
          px: { xs: 2, sm: 3 },
          gap: 2,
          minHeight: '64px !important',
        }}
      >
        <Typography
          variant="h6"
          component="div"
          sx={{
            flexGrow: 1,
            fontWeight: 600,
            fontSize: { xs: '0.95rem', sm: '1.05rem' },
            letterSpacing: '-0.01em',
            color: '#F8FAFC',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          Автоматизация расчёта норм времени при фрезерных операциях
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}>
          {menuItems.map((mi) => (
            <Button
              key={mi.id}
              onClick={() => handleMenuClick(mi.id)}
              variant={mi.id === 'reports' ? 'contained' : 'text'}
              size="small"
              sx={{
                color: '#FFFFFF',
                backgroundColor: mi.id === 'reports' ? '#1D4ED8' : 'transparent',
                '&:hover': {
                  backgroundColor:
                    mi.id === 'reports' ? '#1E40AF' : 'rgba(255, 255, 255, 0.1)',
                },
                textTransform: 'none',
                fontWeight: 500,
                fontSize: '0.82rem',
                px: 1.5,
                py: 0.75,
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              {mi.title}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
};
