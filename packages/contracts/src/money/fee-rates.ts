/**
 * The two fee RATES of RoundingLaw v1, on their own so the law's own code
 * can be run at the specs' target design (5 % of B, 20 % of C + M) by a test
 * that replaces these two numbers and nothing else.
 *
 * FRAIS-ZERO (FOUNDER ORDER 2026-08-25): both rates are 0 until he names a fee
 * design; the law, the fee fields and every reconciliation identity stand.
 */
export const SELLER_PLATFORM_FEE = { numerator: 0, denominator: 100 } as const; // FRAIS-ZERO (was 5% of B)
export const RESELLER_PLATFORM_FEE = { numerator: 0, denominator: 100 } as const; // FRAIS-ZERO (was 20% of (C + M))
