import { describe, expect, it } from 'vitest';
import { boutikColour, seraColour, shopColour } from '../src/faso-premium.js';
import { shopR4Colour, shopR4Meta, shopR4TouchTarget } from '../src/shop-r4/index.js';
import { boutikR2Colour, boutikR2Layout, boutikR2Meta } from '../src/boutik-r2/index.js';
import { seraR4Colour, seraR4CourierLayout, seraR4Meta } from '../src/sera-r4/index.js';

// The values themselves are deep-equalled against docs/design/tokens.shop-r4.json
// and tokens.boutik-r2.json by scripts/check-token-fidelity.mjs. These tests pin
// the founder's choice (2026-12-13) and that the new sets sit BESIDE Faso
// Premium rather than over it, so no app moves before its own slice moves it.

describe('Shop+ R4 Modern Indigo — the founder chose it for Shop+ (2026-12-13)', () => {
  it('carries the pack primary and its pressed tone', () => {
    // The *Meta provenance is structural (no gate deep-equals it), so it is pinned here.
    expect(shopR4Meta).toEqual({
      status: 'R3 approved global identity preserved; R4 presentation specifications',
      revision: 'R4',
    });
    expect(shopR4Colour.primary).toBe('#3730A3');
    expect(shopR4Colour.primaryPressed).toBe('#312E81');
  });

  it('keeps the 48 px touch floor the pack names', () => {
    expect(shopR4TouchTarget).toBe(48);
  });

  it('leaves the Faso Premium Shop+ accent untouched until Shop+ moves', () => {
    expect(shopColour.primary).toBe('#A31D4E');
  });
});

describe('Boutik+ R2 — the founder chose the pack colours for Boutik+ (2026-12-13)', () => {
  it('carries the pack brand and its 48 px floor', () => {
    expect(boutikR2Meta).toEqual({ version: '2.0.0', status: 'recommended_design' });
    expect(boutikR2Colour.brand).toBe('#164B38');
    expect(boutikR2Layout.minTarget).toBe(48);
  });

  it('leaves the Faso Premium Boutik+ accent untouched until Boutik+ moves', () => {
    expect(boutikColour.primary).toBe('#0B5B47');
  });
});

describe("Séra R4 Slate & Cobalt — the founder's Séra pack (2026-12-17), courier app only", () => {
  it('carries the pack primary, its pressed tone and the courier floors', () => {
    expect(seraR4Meta.name).toBe('Séra R4 — Slate & Cobalt');
    expect(seraR4Colour.primary).toBe('#1D4ED8');
    expect(seraR4Colour.pressed).toBe('#1E40AF');
    expect(seraR4CourierLayout.primaryMinDp).toBe(56);
    expect(seraR4CourierLayout.interactiveMinDp).toBe(48);
    expect(seraR4CourierLayout.safetyRegionMinWidthDp).toBe(64);
  });

  it('leaves the Faso Premium Séra accent untouched until the rider app moves', () => {
    expect(seraColour.primary).toBe('#D9A441');
  });
});
