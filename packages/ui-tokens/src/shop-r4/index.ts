/**
 * @platform/ui-tokens/shop-r4 — the Shop+ « Modern Indigo » tokens of the
 * founder's Shop+ UI/UX refinement pack R4 (2026-12-13), chosen by the founder
 * on 2026-12-13 (« Yes, Modern Indigo »).
 *
 * Every value is transcribed VERBATIM from the pack's design/tokens.json,
 * committed beside it as docs/design/tokens.shop-r4.json; the token-fidelity
 * gate deep-equals the two, group for group. A value the pack does not state is
 * not invented here.
 *
 * Scope (the pack's own words, in shopR4Scope): Shop+ reseller and generic
 * buyer/system chrome only. The eight boutique palettes and the header styles a
 * reseller chose stay exactly as stored — these tokens never recolour them.
 * The Faso Premium root (shopColour, pwaColour) stays untouched until every
 * Shop+ surface has moved.
 *
 * Tokens are DATA — RN-safe, no JSX, nothing computed at runtime.
 */

/** shopR4Meta — provenance, verbatim from the pack's tokens.json. */
export const shopR4Meta = {
  status: 'R3 approved global identity preserved; R4 presentation specifications',
  revision: 'R4',
} as const;

export const shopR4Colour = {
  canvas: '#F8F9FC',
  surface: '#FFFFFF',
  primary: '#3730A3',
  primaryPressed: '#312E81',
  accent: '#6366F1',
  soft: '#EEF2FF',
  ink: '#111827',
  muted: '#64748B',
  border: '#E2E8F0',
  success: '#047857',
  warning: '#B45309',
  danger: '#B91C1C',
  commerceCanvas: '#FFFFFF',
  commerceNeutral: '#F1F5F9',
  mutedOnSoft: '#475569',
  controlBorder: '#64748B',
  focus: '#3730A3',
  successBg: '#ECFDF5',
  warningBg: '#FFF7E8',
  warningText: '#92400E',
  dangerBg: '#FEF2F2',
  infoText: '#1E40AF',
  infoBg: '#EFF6FF',
} as const;

export const shopR4Spacing = [4, 8, 12, 16, 20, 24, 32, 40] as const;

export const shopR4TouchTarget = 48 as const;

export const shopR4Radius = [10, 12, 16] as const;

export const shopR4ReferenceViewport = [360, 800] as const;

export const shopR4Scope = {
  global: 'Shop+ reseller and generic buyer/system chrome',
  boutique: 'Preserve all eight existing palettes and 29 headers; theme-bound commerce uses selected palette',
  wishlist: 'Existing wishlist only; shared generic chrome may inherit global tokens. No dedicated redesign, collection or export.',
  otherApps: 'No change',
} as const;

export const shopR4Fonts = {
  use: 'existing approved repository loader',
  reference_fallback: 'system-ui, sans-serif',
} as const;

export const shopR4Typography = {
  page: {
    size: 26,
    line: 32,
  },
  section: {
    size: 18,
    line: 25,
  },
  body: {
    size: 16,
    line: 24,
  },
  label: {
    size: 14,
    line: 20,
  },
  meta: {
    size: 13,
    line: 19,
  },
  amount: {
    size: 30,
    line: 36,
  },
} as const;

export const shopR4Layout = {
  phoneGutter: 16,
  narrowGutter: 12,
  headerMin: 56,
  dock: 64,
  buyerShopMax: 960,
  buyerFormMax: 560,
  buyerWideAt: 768,
} as const;

export const shopR4Motion = {
  durationMs: 180,
  reduced: 'no essential translation or delayed outcome',
} as const;
