import type { Palette, PaletteOptions } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    ledger: { wash: string; rule: string; marker: string; mono: string };
  }
  interface PaletteOptions {
    ledger?: { wash?: string; rule?: string; marker?: string; mono?: string };
  }
}
