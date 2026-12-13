/**
 * @platform/ui-tokens/boutik-r2 — the Boutik+ tokens of the founder's Boutik+
 * UI/UX refinement pack R2, chosen by the founder on 2026-12-13 (pack colours
 * for Boutik+).
 *
 * Every value is transcribed VERBATIM from the pack's design/tokens.json,
 * committed beside it as docs/design/tokens.boutik-r2.json; the token-fidelity
 * gate deep-equals the two, group for group. A value the pack does not state is
 * not invented here. The Faso Premium root (boutikColour) stays untouched until
 * every Boutik+ surface has moved.
 *
 * Tokens are DATA — RN-safe, no JSX, nothing computed at runtime.
 */

/** boutikR2Meta — provenance, verbatim from the pack's tokens.json. */
export const boutikR2Meta = {
  version: '2.0.0',
  status: 'recommended_design',
} as const;

export const boutikR2Colour = {
  brand: '#164B38',
  brandHover: '#103D2D',
  canvas: '#F5F7F3',
  surface: '#FFFFFF',
  ink: '#20342A',
  muted: '#526257',
  border: '#D8E0D7',
  controlBorder: '#7A8B7F',
  successText: '#20583B',
  successBg: '#EAF3EC',
  warningText: '#795000',
  warningBg: '#FFF3D9',
  dangerText: '#A22C2A',
  dangerBg: '#FCEDEB',
  infoText: '#235E86',
  infoBg: '#EAF2FA',
  focus: '#1C6397',
  brandSoft: '#E6EEE7',
} as const;

export const boutikR2Spacing = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64] as const;

export const boutikR2Radius = {
  control: 8,
  card: 12,
  status: 6,
  dialog: 16,
} as const;

export const boutikR2Type = {
  fontUI: 'Instrument Sans',
  fontHeading: 'Bricolage Grotesque',
  fallback: 'system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif',
  body: {
    size: 16,
    line: 24,
    weight: 400,
  },
  pageDesktop: {
    size: 30,
    line: 36,
    weight: 650,
  },
  pagePhone: {
    size: 26,
    line: 32,
    weight: 650,
  },
  section: {
    size: 19,
    line: 26,
    weight: 600,
  },
  dense: {
    size: 14,
    line: 20,
    weight: 400,
  },
  meta: {
    size: 13,
    line: 20,
    weight: 400,
  },
} as const;

export const boutikR2Layout = {
  founderSidebar: 232,
  supplierSidebar: 216,
  rail: 72,
  headerDesktop: 64,
  headerPhone: 56,
  mobileNav: 64,
  gutterPhone: 16,
  gutterTablet: 24,
  gutterDesktop: 32,
  maxWork: 1440,
  maxForm: 1120,
  maxReading: 760,
  minTarget: 48,
  breakpointTablet: 768,
  breakpointDesktop: 1200,
  twoColumnContentMin: 900,
} as const;

export const boutikR2Motion = {
  colorMs: 160,
  panelMs: 180,
  reducedMotion: 'no translation or shimmer',
} as const;

export const boutikR2Focus = {
  width: 3,
  offset: 2,
} as const;
