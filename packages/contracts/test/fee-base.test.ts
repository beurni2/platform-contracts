import { describe, expect, it, vi } from 'vitest';

/*
 * The fee BASES, held at a non-zero rate. Both rates are 0 by the founder's
 * order of 2026-08-25; the bases stand for the day he names a fee design.
 * Only the two RATES are replaced here, by the specs' target design (5 % of
 * B, 20 % of C + M): the law's own fee functions and the waterfall run as
 * shipped, so each base is the one the code builds — B, and C + M, never D
 * (§5.4: « Delivery is OUTSIDE both fee bases »).
 */
vi.mock('../src/money/fee-rates.js', () => ({
  SELLER_PLATFORM_FEE: { numerator: 5, denominator: 100 },
  RESELLER_PLATFORM_FEE: { numerator: 20, denominator: 100 },
}));

const { computeWaterfall, assertQuoteReconciles } = await import('../src/money/waterfall.js');

describe('the fee bases at the target rates (5 % of B, 20 % of C + M)', () => {
  it('the worked baseline of §5.4 comes out to the franc, and D is in neither base', () => {
    // §5.4 worked baseline: B 10,000 · C 1,000 · M 1,500 · D 1,000.
    const w = computeWaterfall({
      sellerBasePrice: 10_000,
      sellerFundedCommission: 1_000,
      resellerMarkup: 1_500,
      deliveryFee: 1_000,
      paymentMode: 'FULL_PREPAY',
    });
    expect(w.productSubtotal).toBe(11_500);
    expect(w.buyerTotal).toBe(12_500);
    expect(w.sellerPlatformFee).toBe(500);
    expect(w.resellerPlatformFee).toBe(500);
    expect(w.sellerNet).toBe(8_500);
    expect(w.resellerNet).toBe(2_000);
    expect(w.platformProductFeeRevenue).toBe(1_000);
    expect(() => assertQuoteReconciles(w)).not.toThrow();
  });

  it('a larger delivery charge changes no fee and no share', () => {
    const base = { sellerBasePrice: 10_000, sellerFundedCommission: 1_000, resellerMarkup: 1_500 } as const;
    const near = computeWaterfall({ ...base, deliveryFee: 0, paymentMode: 'DELIVERY_FEE_PREPAID_PRODUCT_AT_DOOR' });
    const far = computeWaterfall({ ...base, deliveryFee: 4_000, paymentMode: 'DELIVERY_FEE_PREPAID_PRODUCT_AT_DOOR' });
    expect(far.sellerPlatformFee).toBe(near.sellerPlatformFee);
    expect(far.resellerPlatformFee).toBe(near.resellerPlatformFee);
    expect(far.sellerNet).toBe(near.sellerNet);
    expect(far.resellerNet).toBe(near.resellerNet);
    expect(far.buyerTotal - near.buyerTotal).toBe(4_000);
  });
});
