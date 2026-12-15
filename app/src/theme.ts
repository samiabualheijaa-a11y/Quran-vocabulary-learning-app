// Palettes from docs/planning/06-visual-identity.md (contrast checked by contrast_check.py).
export type Palette = { name: string; bg: string; card: string; primary: string; secondary: string; accent: string; ink: string; muted: string; good: string; bad: string };

export const PALETTES: Record<string, Palette> = {
  sunrise: { name: 'Sunrise Garden', bg: '#FFF8EC', card: '#FFFFFF', primary: '#00756A', secondary: '#C2410C', accent: '#FFC83D', ink: '#1F2A44', muted: '#5B6478', good: '#00756A', bad: '#B42318' },
  night: { name: 'Night Sky', bg: '#EEF4FF', card: '#FFFFFF', primary: '#3B3FB6', secondary: '#7A3DB8', accent: '#FFD166', ink: '#14213D', muted: '#4F5B76', good: '#1B7F3B', bad: '#B42318' },
  oasis: { name: 'Oasis', bg: '#FBF3E4', card: '#FFFFFF', primary: '#2E7D32', secondary: '#1565C0', accent: '#FFA94D', ink: '#2B2118', muted: '#5E5246', good: '#2E7D32', bad: '#B42318' },
};

export const FONT = { quran: 'AmiriQuran_400Regular', ui: 'Nunito_600SemiBold', bold: 'Nunito_800ExtraBold' };
export const TAP = 56; // minimum tap target (CLAUDE.md §3)
export const APP_NAME = 'Word Lantern';
