'use client';

import { createTheme, responsiveFontSizes } from '@mui/material';

let theme = createTheme({
  palette: {
    mode: 'light',
    primary:    { main: '#0f1419', light: '#1a2332', dark: '#000000' },
    secondary:  { main: '#c9a55c', light: '#dfc48a', dark: '#a88940' },
    background: { default: '#faf9f7', paper: '#ffffff' },
    text:       { primary: '#1a1a1a', secondary: '#6b7280' },
    divider: '#e5e2dc',
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica Neue", Arial, sans-serif',
    h1: { fontFamily: '"Playfair Display", serif', fontWeight: 600 },
    h2: { fontFamily: '"Playfair Display", serif', fontWeight: 600 },
    h3: { fontFamily: '"Playfair Display", serif', fontWeight: 600 },
    h4: { fontFamily: '"Playfair Display", serif', fontWeight: 600 },
    h5: { fontFamily: '"Playfair Display", serif', fontWeight: 600 },
    h6: { fontFamily: '"Playfair Display", serif', fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: '0.03em' },
    overline: { letterSpacing: '0.15em', fontWeight: 700 },
  },
  shape: { borderRadius: 8 },
  components: {
    MuiCssBaseline: {
      styleOverrides: { body: { backgroundColor: '#faf9f7', overflowX: 'hidden' } },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 8, padding: '12px 28px', transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)' },
        contained: { '&:hover': { transform: 'translateY(-2px)' } },
      },
    },
    MuiPaper: {
      styleOverrides: { root: { borderRadius: 16 } },
    },
  },
});

theme = responsiveFontSizes(theme);

export default theme;
