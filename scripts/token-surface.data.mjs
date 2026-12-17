// WO-5.7 / WO-FP-0 — single source of truth for WHICH GATE OWNS WHICH ui-tokens
// export, now across FIVE built surfaces (shop-r4 and boutik-r2 added in
// canon 3.41.0, sera-r4 in 3.42.0, each its own entry and its own pack
// tokens.json):
//   • faso-premium — the v1.0.0 visual layer, entry `dist/index.js`
//                    (docs/design/tokens.json)
//   • grand-teint  — v1, frozen & byte-preserved under ./legacy for one
//                    transition window, entry `dist/legacy/index.js`
//                    (docs/design/tokens.grand-teint.json)
//
// Three gates read this list and loop over EVERY surface, so no surface's
// exports can silently escape a gate:
//   - check-token-fidelity.mjs    FIDELITY_MAP: built ⊇ its tokens.json (values)
//   - check-design-dimensions.mjs DERIVED / OWNED_GROUPS: doc/computed additions
//   - check-token-coverage.mjs    the UNION covers the WHOLE built surface —
//     FIDELITY_MAP exports ∪ OWNED (dimension) ∪ STRUCTURAL, every value-leaf ∈
//     tokens.json leaves ∪ DERIVED paths. Every export owned by EXACTLY ONE
//     gate on its surface, or the build fails.

/** Faso Premium (WO-FP-0). tokens.json group path → built export name. No
 *  doc-derived additions this wave (every value comes straight from tokens.json),
 *  so DERIVED / OWNED_GROUPS / SUPERSET_OK are empty. */
const FASO_PREMIUM = {
  name: 'faso-premium',
  tokensJson: ['docs', 'design', 'tokens.json'],
  entry: ['packages', 'ui-tokens', 'dist', 'index.js'],
  srcDir: ['packages', 'ui-tokens', 'src'],
  srcFiles: ['faso-premium.ts', 'index.ts'],
  FIDELITY_MAP: {
    'colour.shared': 'sharedColour',
    'colour.boutik': 'boutikColour',
    'colour.shop': 'shopColour',
    'colour.pwa': 'pwaColour',
    'colour.sera': 'seraColour',
    type: 'type',
    radius: 'radius',
    geometry: 'geometry',
    motion: 'motion',
  },
  SUPERSET_OK: [],
  DERIVED: [],
  OWNED_GROUPS: [],
  STRUCTURAL_EXPORTS: ['fasoPremiumMeta'],
};

/** Grand Teint (v1) — the existing lists, byte-unchanged, now pointed at the
 *  ./legacy entry. Frozen for the transition window; still fully gated. */
const GRAND_TEINT = {
  name: 'grand-teint',
  tokensJson: ['docs', 'design', 'tokens.grand-teint.json'],
  entry: ['packages', 'ui-tokens', 'dist', 'legacy', 'index.js'],
  srcDir: ['packages', 'ui-tokens', 'src', 'legacy'],
  srcFiles: ['family.ts', 'themes.ts', 'index.ts'],
  FIDELITY_MAP: {
    'colour.shared': 'sharedColour',
    'colour.shop': 'shopColour',
    'colour.boutik': 'boutikColour',
    'colour.sera': 'seraColour',
    type: 'type',
    spacing: 'spacing',
    radius: 'radius',
    touch: 'touch',
    motion: 'motion',
    celebration: 'celebration',
    money: 'money',
    landmark: 'landmark',
    interaction: 'interaction',
    band: 'band',
    ribbon: 'ribbon',
    skeleton: 'skeleton',
    statusbar: 'statusbar',
    // WO-5.11: tokens.json's `dimension` group carries ONLY the QR block
    // (designer-bundle values). The rest of `dimension` (controlHeight/iconSize)
    // is doc-derived and design-dimensions-owned; `dimension` is a SUPERSET
    // group, so fidelity checks the qr leaves ⊆ built and the derived leaves stay
    // owned there.
    dimension: 'dimension',
  },
  // Groups whose built value is a SUPERSET of tokens.json (doc-derived additions).
  SUPERSET_OK: ['celebration', 'band', 'dimension'],
  // Design-dimension tokens — each value is either (kind 'quote') byte-stated in
  // a canon design-doc line, or (kind 'computed') the product of canon's OWN
  // token leaves. NONE is invented; each anchored by check-design-dimensions.mjs.
  DERIVED: [
    { path: 'celebration.haloPx', value: 220, kind: 'quote', doc: 'docs/design/motion.md', quote: 'halo (220px circle, theme tint)' },
    { path: 'celebration.ringPx', value: 132, kind: 'quote', doc: 'docs/design/motion.md', quote: 'ring (132px, theme colour)' },
    { path: 'band.priceBand.noteWidth', value: 118, kind: 'quote', doc: 'docs/design/components.md', quote: 'right-column honesty note (`caption` `primarySoft`, w 118)' },
    { path: 'dimension.controlHeightPx.primaryButton', value: 56, kind: 'quote', doc: 'docs/design/components.md', quote: '**Size:** h 56; margin x 16.' },
    { path: 'dimension.controlHeightPx.searchField', value: 50, kind: 'quote', doc: 'docs/design/components.md', quote: 'Hairline 1.5 box h 50: search icon 17' },
    { path: 'dimension.controlHeightPx.listRow', value: 44, kind: 'quote', doc: 'docs/design/components.md', quote: '**fixed h 44** (list virtualization law)' },
    { path: 'dimension.controlHeightPx.offlineBanner', value: 30, kind: 'quote', doc: 'docs/design/components.md', quote: 'Ink band h 30' },
    { path: 'dimension.iconSizePx.listRow', value: 17, kind: 'quote', doc: 'docs/design/components.md', quote: 'icon 17 (`ink`)' },
    { path: 'dimension.iconSizePx.emptyState', value: 28, kind: 'quote', doc: 'docs/design/components.md', quote: 'Icon 28 `soft`' },
    { path: 'dimension.iconSizePx.tab', value: 20, kind: 'quote', doc: 'docs/design/components.md', quote: 'icon 20 + word `labelXS` (icon+word law)' },
    { path: 'dimension.iconSizePx.badge', value: 12, kind: 'computed', op: 'product', factors: ['type.scale.labelXS.size', 'type.scale.labelXS.lh'] },
  ],
  OWNED_GROUPS: ['celebration', 'band', 'dimension'],
  STRUCTURAL_EXPORTS: ['grandTeintMeta', 'boutikPlusTheme', 'shopPlusTheme', 'seraTheme', 'themes'],
};

/** Shop+ R4 « Modern Indigo » (founder's Shop+ refinement pack R4, chosen
 *  2026-12-13). Its own entry `dist/shop-r4/index.js`, every group verbatim
 *  from docs/design/tokens.shop-r4.json; nothing derived. */
const SHOP_R4 = {
  name: 'shop-r4',
  tokensJson: ['docs', 'design', 'tokens.shop-r4.json'],
  entry: ['packages', 'ui-tokens', 'dist', 'shop-r4', 'index.js'],
  srcDir: ['packages', 'ui-tokens', 'src', 'shop-r4'],
  srcFiles: ['index.ts'],
  FIDELITY_MAP: {
    colors: 'shopR4Colour',
    spacing: 'shopR4Spacing',
    touchTarget: 'shopR4TouchTarget',
    radius: 'shopR4Radius',
    referenceViewport: 'shopR4ReferenceViewport',
    scope: 'shopR4Scope',
    fonts: 'shopR4Fonts',
    typography: 'shopR4Typography',
    layout: 'shopR4Layout',
    motion: 'shopR4Motion',
  },
  SUPERSET_OK: [],
  DERIVED: [],
  OWNED_GROUPS: [],
  STRUCTURAL_EXPORTS: ['shopR4Meta'],
};

/** Boutik+ R2 (founder's Boutik+ refinement pack R2, chosen 2026-12-13). Its
 *  own entry `dist/boutik-r2/index.js`, every group verbatim from
 *  docs/design/tokens.boutik-r2.json; nothing derived. */
const BOUTIK_R2 = {
  name: 'boutik-r2',
  tokensJson: ['docs', 'design', 'tokens.boutik-r2.json'],
  entry: ['packages', 'ui-tokens', 'dist', 'boutik-r2', 'index.js'],
  srcDir: ['packages', 'ui-tokens', 'src', 'boutik-r2'],
  srcFiles: ['index.ts'],
  FIDELITY_MAP: {
    color: 'boutikR2Colour',
    spacing: 'boutikR2Spacing',
    radius: 'boutikR2Radius',
    type: 'boutikR2Type',
    layout: 'boutikR2Layout',
    motion: 'boutikR2Motion',
    focus: 'boutikR2Focus',
  },
  SUPERSET_OK: [],
  DERIVED: [],
  OWNED_GROUPS: [],
  STRUCTURAL_EXPORTS: ['boutikR2Meta'],
};

/** Séra R4 « Slate & Cobalt » (founder's Séra refinement pack R4,
 *  2026-12-17, courier app only). Its own entry `dist/sera-r4/index.js`,
 *  every group verbatim from docs/design/tokens.sera-r4.json; nothing derived. */
const SERA_R4 = {
  name: 'sera-r4',
  tokensJson: ['docs', 'design', 'tokens.sera-r4.json'],
  entry: ['packages', 'ui-tokens', 'dist', 'sera-r4', 'index.js'],
  srcDir: ['packages', 'ui-tokens', 'src', 'sera-r4'],
  srcFiles: ['index.ts'],
  FIDELITY_MAP: {
    colors: 'seraR4Colour',
    spacing: 'seraR4Spacing',
    radius: 'seraR4Radius',
    rider: 'seraR4Rider',
    fonts: 'seraR4Fonts',
    typography: 'seraR4Typography',
    courierLayout: 'seraR4CourierLayout',
  },
  SUPERSET_OK: [],
  DERIVED: [],
  OWNED_GROUPS: [],
  STRUCTURAL_EXPORTS: ['seraR4Meta'],
};

/** Every built surface a gate must sweep. */
export const SURFACES = [FASO_PREMIUM, GRAND_TEINT, SHOP_R4, BOUTIK_R2, SERA_R4];
