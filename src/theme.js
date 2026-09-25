// theme.js — MUI v6 theme for Smart Classroom Portal
// Design direction: a gradebook ledger. Flat surfaces, hairline rules,
// tabular numerals, one accent colour used sparingly.
//
// Fonts (add to index.html):
// <link rel="preconnect" href="https://fonts.googleapis.com">
// <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
// <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@400;500;600&family=Newsreader:opsz,wght@6..72,400;6..72,500&display=swap" rel="stylesheet">

import { createTheme } from '@mui/material/styles';

// ── Palette tokens ────────────────────────────────────────────────
const INK        = '#0F2019'; // near-black, green-shifted — body text
const BOARD      = '#23594A'; // primary: chalkboard green
const BOARD_DEEP = '#17392F'; // hover / pressed
const WASH       = '#DFE9E3'; // tinted band background — use twice per site, max
const PAPER      = '#F4F6F3'; // page background
const CARD       = '#FFFFFF';
const RULE       = '#C9D5CE'; // hairline dividers and card borders
const MUTED      = '#5A6D64'; // secondary text
const MARKER     = '#F2C14E'; // the one accent — highlighter yellow
const FLAG       = '#B23A48'; // errors and "before" state only

const SANS    = '"IBM Plex Sans", system-ui, -apple-system, sans-serif';
const DISPLAY = '"Newsreader", Georgia, serif';
const MONO    = '"IBM Plex Mono", ui-monospace, "SF Mono", monospace';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary:    { main: BOARD, dark: BOARD_DEEP, light: WASH, contrastText: '#FFFFFF' },
    secondary:  { main: MARKER, contrastText: INK },
    error:      { main: FLAG },
    background: { default: PAPER, paper: CARD },
    text:       { primary: INK, secondary: MUTED },
    divider:    RULE,
    // Custom tokens — reference as theme.palette.ledger.*
    ledger: { wash: WASH, rule: RULE, marker: MARKER, mono: MONO },
  },

  shape: { borderRadius: 3 }, // crisp, not pill-shaped

  typography: {
    fontFamily: SANS,
    h1: {
      fontFamily: DISPLAY, fontWeight: 400,
      fontSize: 'clamp(2.4rem, 5vw, 3.9rem)',
      lineHeight: 1.06, letterSpacing: '-0.02em',
    },
    h2: {
      fontFamily: DISPLAY, fontWeight: 400,
      fontSize: 'clamp(1.9rem, 3.4vw, 2.7rem)',
      lineHeight: 1.14, letterSpacing: '-0.015em',
    },
    h3: {
      fontFamily: DISPLAY, fontWeight: 400,
      fontSize: 'clamp(1.5rem, 2.4vw, 2rem)',
      lineHeight: 1.2, letterSpacing: '-0.01em',
    },
    h4: { fontFamily: DISPLAY, fontWeight: 400, fontSize: '1.5rem', lineHeight: 1.25 },
    h5: { fontFamily: SANS, fontWeight: 600, fontSize: '1.15rem', lineHeight: 1.35 },
    h6: { fontFamily: SANS, fontWeight: 600, fontSize: '1rem', lineHeight: 1.4 },
    subtitle1: { fontSize: '1.15rem', lineHeight: 1.6, color: MUTED },
    body1: { fontSize: '1rem', lineHeight: 1.65 },
    body2: { fontSize: '0.9rem', lineHeight: 1.6 },
    // The utility face. Use for eyebrows, kickers, prices, scores, timestamps.
    overline: {
      fontFamily: MONO, fontWeight: 500, fontSize: '0.72rem',
      letterSpacing: '0.14em', textTransform: 'uppercase', lineHeight: 1.8,
    },
    button: { fontFamily: SANS, fontWeight: 600, textTransform: 'none', letterSpacing: 0 },
  },

  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: PAPER, WebkitFontSmoothing: 'antialiased' },
        // Every number on this site is tabular.
        '.mono': { fontFamily: MONO, fontVariantNumeric: 'tabular-nums' },
        '@media (prefers-reduced-motion: reduce)': {
          '*': { animationDuration: '0.01ms !important', transitionDuration: '0.01ms !important' },
        },
      },
    },

    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 3, paddingInline: 20, paddingBlock: 10 },
        containedPrimary: { '&:hover': { backgroundColor: BOARD_DEEP } },
        outlined: { borderColor: RULE, '&:hover': { borderColor: BOARD, backgroundColor: 'transparent' } },
        sizeLarge: { paddingInline: 26, paddingBlock: 13, fontSize: '1rem' },
      },
    },

    // Flat paper with a hairline. No shadows anywhere on this site.
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: { border: `1px solid ${RULE}`, borderRadius: 3, backgroundImage: 'none' },
      },
    },
    MuiPaper: { defaultProps: { elevation: 0 }, styleOverrides: { root: { backgroundImage: 'none' } } },

    MuiAppBar: {
      defaultProps: { elevation: 0, color: 'transparent', position: 'sticky' },
      styleOverrides: {
        root: {
          backgroundColor: 'rgba(244,246,243,0.92)',
          backdropFilter: 'saturate(180%) blur(6px)',
          borderBottom: `1px solid ${RULE}`,
        },
      },
    },

    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 2, fontFamily: MONO, fontSize: '0.7rem', letterSpacing: '0.08em' },
      },
    },

    MuiTableCell: {
      styleOverrides: {
        root: { borderColor: RULE, fontVariantNumeric: 'tabular-nums' },
        head: {
          fontFamily: MONO, fontWeight: 500, fontSize: '0.72rem',
          letterSpacing: '0.12em', textTransform: 'uppercase', color: MUTED,
          backgroundColor: PAPER,
        },
      },
    },

    MuiAccordion: {
      defaultProps: { elevation: 0, disableGutters: true, square: true },
      styleOverrides: {
        root: {
          borderBottom: `1px solid ${RULE}`,
          '&::before': { display: 'none' },
          backgroundColor: 'transparent',
        },
      },
    },
    MuiAccordionSummary: { styleOverrides: { root: { paddingInline: 0, minHeight: 64 } } },
    MuiAccordionDetails: { styleOverrides: { root: { paddingInline: 0, paddingBottom: 24 } } },

    MuiToggleButton: {
      styleOverrides: {
        root: {
          fontFamily: MONO, fontSize: '0.78rem', letterSpacing: '0.08em',
          textTransform: 'none', borderColor: RULE, paddingInline: 18,
          '&.Mui-selected': {
            backgroundColor: MARKER, color: INK,
            '&:hover': { backgroundColor: MARKER },
          },
        },
      },
    },

    MuiSlider: {
      styleOverrides: {
        root: { color: BOARD, height: 3 },
        thumb: { borderRadius: 2, width: 14, height: 22 }, // reads as a ruler marker
        valueLabel: { fontFamily: MONO, backgroundColor: INK, borderRadius: 2 },
      },
    },

    MuiTextField: { defaultProps: { variant: 'outlined', fullWidth: true } },
    MuiOutlinedInput: {
      styleOverrides: {
        notchedOutline: { borderColor: RULE },
        root: { borderRadius: 3, backgroundColor: CARD },
      },
    },

    MuiDivider: { styleOverrides: { root: { borderColor: RULE } } },
    MuiLink: {
      defaultProps: { underline: 'none' },
      styleOverrides: {
        root: {
          color: BOARD, borderBottom: `1px solid ${RULE}`,
          '&:hover': { borderBottomColor: BOARD },
        },
      },
    },
    MuiContainer: { defaultProps: { maxWidth: 'lg' } },
  },
});

export default theme;
