import { describe, expect, it } from 'vitest';
import { DOMAIN_PAYLOAD_SCHEMAS } from '../src/domain-schemas.js';

/**
 * MESSAGES-PARTAGES-1 (canon v3.30.0) — the yardstick the stand-ins are
 * certified against is the messages the real apps send. Before this version
 * it described three messages no app sent, so a stand-in could print « 8/8 »
 * while imitating nobody.
 */

const ORDER = 'order-quote-abc123';

describe('the yardstick is the real messages', () => {
  it('payment provider: the sandbox test button\'s charge confirmation passes (redelivery yes or no)', () => {
    const asSent = {
      provider: 'sandbox-provider',
      payment_attempt_id: 'leg-checkout-1',
      collectRef: 'collect-leg-checkout-1',
      amount: 12_500,
      fee: 0,
      status: 'held',
      order_id: ORDER,
      redelivery: false,
    };
    expect(DOMAIN_PAYLOAD_SCHEMAS['payment-provider'].safeParse(asSent).success).toBe(true);
    expect(DOMAIN_PAYLOAD_SCHEMAS['payment-provider'].safeParse({ ...asSent, redelivery: 2 }).success).toBe(false);
  });

  it('payment provider: the sandbox test button\'s refund confirmation passes, as its own shape', () => {
    const asSent = {
      provider: 'sandbox-provider',
      refund_key: 'rbt-1',
      refundRef: 'refund-rbt-1',
      collectRef: 'collect-leg-checkout-1',
      amount: 12_500,
      fee: 0,
      status: 'refunded',
      order_id: ORDER,
      redelivery: false,
    };
    expect(DOMAIN_PAYLOAD_SCHEMAS['payment-provider'].safeParse(asSent).success).toBe(true);
    expect(DOMAIN_PAYLOAD_SCHEMAS['payment-provider'].safeParse({ ...asSent, status: 'held' }).success).toBe(false);
    const { refundRef: _r, ...sans } = asSent;
    expect(DOMAIN_PAYLOAD_SCHEMAS['payment-provider'].safeParse(sans).success).toBe(false);
  });

  it('eligibility: Séra\'s real signal passes; the old five-field drawing fails', () => {
    const real = {
      order_id: ORDER,
      task_id: `task-${ORDER}`,
      validation_id: `val-${ORDER}`,
      result: 'validated',
      settlement_eligibility: true,
      supplier_ref: 'sup-0001',
    };
    expect(DOMAIN_PAYLOAD_SCHEMAS.eligibility.safeParse(real).success).toBe(true);
    const { supplier_ref: _s, ...oldDrawing } = real;
    expect(DOMAIN_PAYLOAD_SCHEMAS.eligibility.safeParse(oldDrawing).success).toBe(false);
  });

  it('readiness: Boutik+\'s real message passes; the old drawing fails', () => {
    expect(
      DOMAIN_PAYLOAD_SCHEMAS.readiness.safeParse({ orderId: ORDER, ready: true, asOf: '2026-11-28T10:00:00.000Z', supplierRef: 'sup-0001' })
        .success,
    ).toBe(true);
    expect(
      DOMAIN_PAYLOAD_SCHEMAS.readiness.safeParse({ orderId: ORDER, packageId: 'pkg-1', readinessConfirmed: true, at: '2026-11-28T10:00:00.000Z' })
        .success,
    ).toBe(false);
  });

  it('each real message with one unknown field added fails', () => {
    const cases: [keyof typeof DOMAIN_PAYLOAD_SCHEMAS, Record<string, unknown>][] = [
      ['payment-provider', { provider: 'sandbox-provider', payment_attempt_id: 'leg-1', collectRef: 'c-1', amount: 1, fee: 0, status: 'held', order_id: ORDER, redelivery: false }],
      ['eligibility', { order_id: ORDER, task_id: 't', validation_id: 'v', result: 'validated', settlement_eligibility: true, supplier_ref: 's' }],
      ['readiness', { orderId: ORDER, ready: true, asOf: '2026-11-28T10:00:00.000Z' }],
    ];
    for (const [domain, real] of cases) {
      expect(DOMAIN_PAYLOAD_SCHEMAS[domain].safeParse(real).success, domain).toBe(true);
      expect(DOMAIN_PAYLOAD_SCHEMAS[domain].safeParse({ ...real, unknownField: 1 }).success, domain).toBe(false);
    }
  });
});
