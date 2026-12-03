import { describe, expect, it, vi } from 'vitest';

/*
 * The fee BASES, held at a non-zero rate. Both rates are 0 by the founder's
 * order of 2026-08-25; the bases stand for the day he names a fee design.
 * Here the two fee functions run at the specs' target design (5 % of B, 20 %
 * of C + M, under the same floor), and the waterfall must hand them exactly
 * B, and exactly C and M — never D (§5.4: « Delivery is OUTSIDE both fee
 * bases »).
 */
const calls = vi.hoisted(() => ({ seller: [] as number[][], reseller: [] as number[][] }));

vi.mock('../src/money/rounding-law.js', async (importOriginal) => {
  const real = await importOriginal<typeof import('../src/money/rounding-law.js')>();
  return {
    ...real,
    sellerPlatformFee: (b: number) => {
      calls.seller.push([b]);
      return Math.floor((b * 5) / 100);
    },
    resellerPlatformFee: (c: number, m: number) => {
      calls.reseller.push([c, m]);
      return Math.floor(((c + m) * 20) / 100);
    },
  };
});

const { computeWaterfall, assertQuoteReconciles } = await import('../src/money/waterfall.js');

describe('the fee bases at the target rates (5 % of B, 20 % of C + M)', () => {
  it('the worked baseline of §5.4 comes out to the franc, and D is in neither base', () => {
    calls.seller.length = 0;
    calls.reseller.length = 0;
    // §5.4 worked baseline: B 10,000 · C 1,000 · M 1,500 · D 1,000.
    const w = computeWaterfall({
      sellerBasePrice: 10_000,
      sellerFundedCommission: 1_000,
      resellerMarkup: 1_500,
      deliveryFee: 1_000,
      paymentMode: 'FULL_PREPAY',
    });
    expect(calls.seller).toEqual([[10_000]]);
    expect(calls.reseller).toEqual([[1_000, 1_500]]);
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
