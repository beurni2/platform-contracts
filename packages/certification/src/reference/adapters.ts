import {
  DOMAIN_PAYLOAD_SCHEMAS,
} from '../domain-schemas.js';
import { makeReferenceAdapter } from './base.js';
import type { MockAdapter } from '../adapter.js';

/**
 * Reference mock — payment provider (checkout leg confirm → payout submitted
 * → paid). Payloads carry the DEPLOYED provider-webhook shape (top-level
 * amount/status — what shop-plus OrderSpine parses; E1-assembly alignment,
 * see domain-schemas.ts).
 */
export const referencePaymentProviderMock: MockAdapter = makeReferenceAdapter({
  domain: 'payment-provider',
  producerSchema: DOMAIN_PAYLOAD_SCHEMAS['payment-provider'],
  sequence: (seed) => {
    const payload = (collectRef: string, amount: number, status: 'held' | 'captured') => ({
      provider: 'sandbox-provider',
      payment_attempt_id: `payatt_${seed}`,
      collectRef,
      amount,
      fee: 0,
      status,
      order_id: `order_${seed}`,
      redelivery: false,
    });
    // MESSAGES-PARTAGES-1 — the refund confirmation is its own shape.
    const refund = {
      provider: 'sandbox-provider',
      refund_key: `refund_${seed}`,
      refundRef: `refund-ref_${seed}`,
      collectRef: `collect_${seed}`,
      amount: 12_500,
      fee: 0,
      status: 'refunded' as const,
      order_id: `order_${seed}`,
      redelivery: false,
    };
    return [
      { name: 'payment.checkout_leg_confirmed.v1', payload: payload(`collect_${seed}`, 12_500, 'held') },
      { name: 'payout.submitted.v1', payload: payload(`payout_${seed}`, 12_500, 'held') },
      { name: 'payout.paid.v1', payload: payload(`payout_${seed}`, 12_500, 'captured') },
      { name: 'payment.refund_confirmed.v1', payload: refund },
    ];
  },
  projectionValue: (seed) => ({ orderId: `order_${seed}`, escrowStatus: 'held', legs: 1 }),
  invalidTransition: {
    from: 'refunded',
    to: 'held',
    reason: 'a refunded payment leg can never re-enter held — provider truth is final',
  },
});

/**
 * Reference mock — eligibility. Payloads carry the LIVE producer's shape
 * (sera CustodySpine: amount-free SE-I09 signal; E1-assembly alignment, see
 * domain-schemas.ts), `supplier_ref` included (canon v3.30.0). The sequence
 * is the at-least-once world: the signal for three seeded orders.
 */
export const referenceEligibilityMock: MockAdapter = makeReferenceAdapter({
  domain: 'eligibility',
  producerSchema: DOMAIN_PAYLOAD_SCHEMAS.eligibility,
  sequence: (seed) => {
    const payload = (n: number) => ({
      order_id: `order_${seed}_${n}`,
      task_id: `task_${seed}_${n}`,
      validation_id: `val_${seed}_${n}`,
      result: 'validated' as const,
      settlement_eligibility: true as const,
      // The founder's supplier-number shape (2026-12-06): no underscore.
      supplier_ref: `sup-${seed}`,
    });
    return [
      { name: 'delivery.validated.v1', payload: payload(1) },
      { name: 'delivery.validated.v1', payload: payload(2) },
      { name: 'delivery.validated.v1', payload: payload(3) },
    ];
  },
  projectionValue: (seed) => ({ orderId: `order_${seed}`, obligationState: 'Eligible' }),
  invalidTransition: {
    from: 'Paid',
    to: 'Eligible',
    reason: 'a paid settlement obligation can never regress to eligible',
  },
});

/** Reference mock — supply projection (offer published → availability changes). */
export const referenceSupplyProjectionMock: MockAdapter = makeReferenceAdapter({
  domain: 'supply-projection',
  producerSchema: DOMAIN_PAYLOAD_SCHEMAS['supply-projection'],
  sequence: (seed) => {
    const payload = (available: number) => ({
      productVersionId: `pv_${seed}`,
      offerVersion: `offer_${seed}@1`,
      basePrice: 10_000,
      resellerCommission: 1_000,
      available,
      productName: 'Savon de karité', // SUPPLY-DISPLAY-FIELDS-1 — display fields now required on the wire
      assetRefs: [`media/pv_${seed}/hero.jpg`],
      // CATEGORY-WIRE-1 (v3.0.0). A VALUE, never a taxonomy: canon types every
      // category as a free string and leaves the category floor to the founder.
      // This one is chosen to be realistic for a shea soap so the reference
      // chain exercises a category a consumer would actually recognise.
      category: 'sealed_beauty_cosmetics',
    });
    return [
      { name: 'offer.published.v1', payload: payload(5) },
      { name: 'inventory.availability.changed.v1', payload: payload(4) },
      { name: 'inventory.adjusted.v1', payload: payload(4) },
    ];
  },
  projectionValue: (seed) => ({ productVersionId: `pv_${seed}`, available: 4 }),
  invalidTransition: {
    from: 'expired',
    to: 'active',
    reason: 'an expired offer version never reactivates — a change is a new version (B+I-04)',
  },
});

/**
 * Reference mock — readiness: the canon message Boutik+ sends Séra when a
 * parcel is ready (canon v3.30.0), for three seeded orders. `ready` is
 * always true on this wire; acceptance and the challenge never ride it.
 *
 * The event name is a LABEL the harness needs, not what travels: the
 * readiness message goes to Séra's door with no event wrapper (the founder's
 * « Shape them as they are »), and Shop+'s own `fulfillment.ready.v1` is a
 * different message. So the supplier's reference, which may ride the
 * readiness message only, is left out here, as Boutik+ leaves it out when it
 * does not know the supplier; the yardstick test proves the shape takes it.
 */
export const referenceReadinessMock: MockAdapter = makeReferenceAdapter({
  domain: 'readiness',
  producerSchema: DOMAIN_PAYLOAD_SCHEMAS.readiness,
  sequence: (seed) => {
    const payload = (n: number) => ({
      orderId: `order_${seed}_${n}`,
      ready: true as const,
      asOf: '2026-07-09T10:00:00.000Z',
    });
    return [
      { name: 'fulfillment.ready.v1', payload: payload(1) },
      { name: 'fulfillment.ready.v1', payload: payload(2) },
      { name: 'fulfillment.ready.v1', payload: payload(3) },
    ];
  },
  projectionValue: (seed) => ({ orderId: `order_${seed}`, ready: true }),
  invalidTransition: {
    from: 'dispatched',
    to: 'ready',
    reason: 'a dispatched package never returns to ready — custody rules govern from pickup',
  },
});

export const REFERENCE_ADAPTERS: readonly MockAdapter[] = [
  referencePaymentProviderMock,
  referenceEligibilityMock,
  referenceSupplyProjectionMock,
  referenceReadinessMock,
];
