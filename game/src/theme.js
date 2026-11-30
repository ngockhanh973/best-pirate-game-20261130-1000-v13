// EMBERWAKE identity tokens — v13. One dusk system across all four shots.
// The bold place is the ember-rose sky band + pale-gold sun; everything else is
// disciplined ink-sea, sand parchment and one gold accent. New for v13: the sea
// shifts bluer (petrol-indigo, not v12's green teal), the sky shifts rose (not
// burnt orange), the enemy shifts oxblood/scarlet, data labels go sans (v12 set
// almost everything in serif).

export const IDENTITY = 'EMBERWAKE';
export const FOOTER_LINE = 'CHART OF THE SIX PORTS — EMBERWAKE';

export const W = 1280;
export const H = 800;

export const INK = {
  sea: '#0E2A3A',
  seaDeep: '#0A1F2C',
  skyTop: '#B4472F',
  skyLow: '#7E2E22',
  sun: '#F4C95D',
  sunHalo: 'rgba(244, 201, 93, 0.28)',
  parchment: '#F3E7C6',
  parchmentEdge: '#1C2620',
  textOnParchment: '#101A13',
  textOnParchmentSoft: '#4A3A28',
  cream: '#F3EAD2',
  gold: '#E9A93B',
  goldDeep: '#B97F22',
  enemyDark: '#8C2B23',
  enemySail: '#D8492F',
  gauge: '#2F7D6A',
  danger: '#B3271E',
  wake: '#EAF2EE',
  chartLine: 'rgba(234, 242, 238, 0.10)',
  contour: 'rgba(234, 242, 238, 0.16)',
  sand: '#D9C08A',
  sandDot: '#6B4A26',
  hullWood: '#3A2415',
  sailAmber: '#E8B34B',
  sailShade: '#C98F2E',
};

export const FONT_DISPLAY = `'Noto Serif Display', Georgia, 'Noto Serif', 'DejaVu Serif', serif`;
export const FONT_DATA = `'Noto Sans', 'DejaVu Sans', Arial, sans-serif`;

export function display(size, weight = 700) {
  return `${weight} ${size}px ${FONT_DISPLAY}`;
}

export function data(size, weight = 700) {
  return `${weight} ${size}px ${FONT_DATA}`;
}

export function hand(size) {
  return `italic 400 ${size}px ${FONT_DISPLAY}`;
}
