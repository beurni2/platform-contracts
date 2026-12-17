/**
 * @platform/ui-tokens/sera-r4 — the Séra « Slate & Cobalt » tokens of the
 * founder's Séra UI/UX refinement pack R4 (2026-12-17), courier app only.
 *
 * Every value is transcribed VERBATIM from the pack's design/tokens.json,
 * committed beside it as docs/design/tokens.sera-r4.json; the token-fidelity
 * gate deep-equals the two, group for group. A value the pack does not state is
 * not invented here.
 *
 * Scope (the pack's own words, in seraR4Meta.scope): the courier app. The
 * Faso Premium root (seraColour) stays untouched until every Séra rider screen
 * has moved; the dispatch console is not in this set.
 *
 * Tokens are DATA — RN-safe, no JSX, nothing computed at runtime.
 */

/** seraR4Meta — provenance, verbatim from the pack's tokens.json. */
export const seraR4Meta = {
  name: 'Séra R4 — Slate & Cobalt',
  scope: 'Courier only. Removed unused R3 desktop admin geometry; no standalone Séra dispatch UI.',
} as const;

export const seraR4Colour = {
  primary: '#1D4ED8',
  pressed: '#1E40AF',
  accent: '#2563EB',
  ink: '#0F172A',
  secondary: '#475569',
  canvas: '#F8FAFC',
  surface: '#FFFFFF',
  soft: '#EFF6FF',
  border: '#E2E8F0',
  controlBorder: '#64748B',
  success: '#047857',
  successSoft: '#E7F4ED',
  warning: '#92400E',
  warningSoft: '#FFF4DD',
  danger: '#B91C1C',
  dangerSoft: '#FDECEC',
  disabledBg: '#E2E8F0',
  disabledFg: '#475569',
} as const;

export const seraR4Spacing = [4, 8, 12, 16, 20, 24, 32] as const;

export const seraR4Radius = {
  button: 8,
  card: 12,
} as const;

export const seraR4Rider = {
  primaryMinHeight: 56,
  touchMin: 48,
  referenceWidth: 360,
  referenceHeight: 800,
} as const;

export const seraR4Fonts = {
  text: 'Instrument Sans',
  display: 'Bricolage Grotesque',
  prototype: 'system sans',
} as const;

export const seraR4Typography = {
  bodySp: 16,
  supportMinSp: 14,
  titleSp: [24, 28],
  buttonSp: [14, 16],
  brand: 'Bricolage Grotesque if existing licensed asset',
  body: 'Instrument Sans if existing licensed asset',
  fallback: 'system sans, measured on device',
} as const;

export const seraR4CourierLayout = {
  outerInsetDp: 16,
  contentMaxDp: 480,
  headerMinDp: 56,
  primaryMinDp: 56,
  interactiveMinDp: 48,
  safetyRegionMinWidthDp: 64,
  safeArea: 'OS insets, not fixed values',
  reflow: 'single column; no fixed content height; in-flow action fallback with text/keyboard',
} as const;
