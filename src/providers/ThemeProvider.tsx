'use client';

import { ThemeProvider as MuiProvider, CssBaseline } from '@mui/material';
import theme from '@/theme/theme';

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <MuiProvider theme={theme}>
      <CssBaseline />
      {children}
    </MuiProvider>
  );
}
