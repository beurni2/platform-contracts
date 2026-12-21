import { describe, expect, it } from 'vitest';
import * as publicApi from '../src/index.js';
import type { z } from 'zod';

/**
 * MESSAGES-PARTAGES-1 (canon v3.30.0) — the nine door messages and Séra's two
 * delivery events, each with one strict shape; since v3.31.0 a tenth message,
 * the return check's answer; since v3.43.0 an eleventh, Boutik+'s ask of
 * whether the pickup code was accepted. Every positive below is the
 * message EXACTLY as its sender composes it today (the composer named beside
 * it); the app repositories prove the same from their real code.
 */

const ORDER = 'order-quote-abc123';
const AT = '2026-11-28T10:00:00.000Z';

type Case = { name: string; schema: z.ZodType; real: Record<string, unknown> };

const DOOR_MESSAGES: Case[] = [
  // Shop+ order Durable Object, the funding fact written at « confirmed ».
  {
    name: 'FundingMessageV1',
    schema: publicApi.FundingMessageV1Schema,
    real: { orderId: ORDER, status: 'funded', paymentMode: 'FULL_PREPAY', asOf: AT },
  },
  // Boutik+ fulfillment Durable Object, the readiness fact to Séra.
  {
    name: 'ReadinessMessageV1',
    schema: publicApi.ReadinessMessageV1Schema,
    real: { orderId: ORDER, ready: true, asOf: AT, supplierRef: 'sup-0001' },
  },
  // Séra custody, the transit marks.
  {
    name: 'TransitMessageV1',
    schema: publicApi.TransitMessageV1Schema,
    real: { orderId: ORDER, stage: 'en_route', asOf: AT },
  },
  // Shop+ order Durable Object, arming the buyer's code at custody.
  {
    name: 'DropCodeArmMessageV1',
    schema: publicApi.DropCodeArmMessageV1Schema,
    real: { orderId: ORDER, command_id: `arm-remise-${ORDER}`, kind: 'buyer_drop_code', secret: '4821' },
  },
  {
    name: 'DoorReferenceMessageV1',
    schema: publicApi.DoorReferenceMessageV1Schema,
    real: { orderId: ORDER, command_id: `door-reference-${ORDER}-ref-1`, reference: 'ref-1' },
  },
  {
    name: 'DoorSignalMessageV1',
    schema: publicApi.DoorSignalMessageV1Schema,
    real: {
      orderId: ORDER,
      command_id: 'door-signal-whk-1-a1',
      event: { name: 'payment.door_leg_confirmed.v1', envelope: {}, payload: {} },
    },
  },
  {
    name: 'StockHoldMessageV1',
    schema: publicApi.StockHoldMessageV1Schema,
    real: { productVersionId: 'pv-0001', reservationId: 'resa-0001', orderId: ORDER },
  },
  {
    name: 'StockReleaseMessageV1',
    schema: publicApi.StockReleaseMessageV1Schema,
    real: { productVersionId: 'pv-0001', reservationId: 'resa-0001', reason: 'payment_failed' },
  },
  // Boutik+ offer Worker, the pickup and the return code checks (one shape).
  {
    name: 'CodeCheckAskV1',
    schema: publicApi.CodeCheckAskV1Schema,
    real: { command_id: `cmd-boutik-ramassage-${ORDER}-1`, orderId: ORDER, code: 'K7Q-4MZ' },
  },
  // Séra logistics, the answer to the pickup check.
  {
    name: 'CodeCheckAnswerV1',
    schema: publicApi.CodeCheckAnswerV1Schema,
    real: { ok: true, verdict: 'confirme' },
  },
  // Séra logistics, the answer to the return check: the bag this confirmation covers.
  {
    name: 'ReturnCheckAnswerV1',
    schema: publicApi.ReturnCheckAnswerV1Schema,
    real: { ok: true, verdict: 'confirme', orderIds: [ORDER, `${ORDER}-2`] },
  },
  // Boutik+ offer Worker, asking Séra whether the rider's pickup code was accepted for an order.
  {
    name: 'PickupStateAskV1',
    schema: publicApi.PickupStateAskV1Schema,
    real: { orderId: ORDER },
  },
];

describe('the door messages — exactly the fields they carry', () => {
  it.each(DOOR_MESSAGES.map((c) => [c.name, c] as const))('%s: the real message parses', (_n, c) => {
    expect(c.schema.safeParse(c.real).success).toBe(true);
  });

  it.each(DOOR_MESSAGES.map((c) => [c.name, c] as const))(
    '%s: one field the shape does not name is refused, and the refusal names it',
    (_n, c) => {
      const r = c.schema.safeParse({ ...c.real, extraField: 'x' });
      expect(r.success).toBe(false);
      expect(JSON.stringify(r.error?.issues)).toContain('extraField');
    },
  );

  it.each(
    DOOR_MESSAGES.flatMap((c) => Object.keys(c.real).map((k) => [`${c.name} without ${k}`, c, k] as const)),
  )('%s is refused', (_label, c, key) => {
    const { [key]: _gone, ...rest } = c.real;
    // supplierRef is the one optional field the real readiness message may omit
    const expected = c.name === 'ReadinessMessageV1' && key === 'supplierRef';
    expect(c.schema.safeParse(rest).success).toBe(expected);
  });

  it('the funding message: cancelled parses; the receiver-only spellings no app sends are refused', () => {
    const real = DOOR_MESSAGES[0]!.real;
    const S = publicApi.FundingMessageV1Schema;
    expect(S.safeParse({ ...real, status: 'cancelled' }).success).toBe(true);
    expect(S.safeParse({ ...real, status: 'unfunded' }).success).toBe(false);
    expect(S.safeParse({ ...real, stale: true }).success).toBe(false);
    expect(S.safeParse({ ...real, paymentMode: 'CASH' }).success).toBe(false);
  });

  it('the funding message: a package must list the order it travels with', () => {
    const real = DOOR_MESSAGES[0]!.real;
    const S = publicApi.FundingMessageV1Schema;
    expect(S.safeParse({ ...real, package: { packageId: 'colis-1', orderIds: [ORDER, 'order-quote-def456'] } }).success).toBe(true);
    expect(S.safeParse({ ...real, package: { packageId: 'colis-1', orderIds: ['order-a', 'order-b'] } }).success).toBe(false);
  });

  it('the readiness message: ready is always true; the drawing no app sends is refused', () => {
    const S = publicApi.ReadinessMessageV1Schema;
    expect(S.safeParse({ orderId: ORDER, ready: false, asOf: AT }).success).toBe(false);
    expect(S.safeParse({ orderId: ORDER, ready: true, asOf: AT, stale: true }).success).toBe(false);
    expect(S.safeParse({ orderId: ORDER, packageId: 'pkg-1', readinessConfirmed: true, at: AT }).success).toBe(false);
  });

  it('the readiness message carries no evidence and no secret', () => {
    const real = DOOR_MESSAGES[1]!.real;
    for (const extra of [
      { photoRef: 'media/abc' },
      { readinessChallenge: 'srch-abc' },
      { sellerReadinessChallenge: 'srch-abc' },
      { buyerDropCode: '4821' },
      { pickupVerificationCode: '9911' },
      { supplierName: 'Atelier Bazin' },
      { supplierPhone: '+226 70 00 00 00' },
    ]) {
      expect(publicApi.ReadinessMessageV1Schema.safeParse({ ...real, ...extra }).success, Object.keys(extra)[0]).toBe(false);
    }
  });

  it('the supplier reference rides the readiness message only: every other door message refuses it', () => {
    for (const c of DOOR_MESSAGES.filter((m) => m.name !== 'ReadinessMessageV1')) {
      for (const extra of [{ supplierRef: 'sup-0001' }, { supplier_ref: 'sup-0001' }, { supplierId: 'sup-0001' }]) {
        expect(c.schema.safeParse({ ...c.real, ...extra }).success, `${c.name} took ${Object.keys(extra)[0]}`).toBe(false);
      }
    }
  });

  it('no door message carries money', () => {
    for (const c of DOOR_MESSAGES) {
      for (const extra of [{ amount: 12_000 }, { buyerTotal: 12_500 }, { sellerBasePrice: 10_000 }, { deliveryFee: 500 }]) {
        expect(c.schema.safeParse({ ...c.real, ...extra }).success, `${c.name} took ${Object.keys(extra)[0]}`).toBe(false);
      }
    }
  });

  it('only the buyer drop code is armed at the custody door; the other secrets are refused there', () => {
    const real = DOOR_MESSAGES[3]!.real;
    for (const kind of ['pickup_verification_code', 'seller_readiness_challenge', 'handoff_authorization']) {
      expect(publicApi.DropCodeArmMessageV1Schema.safeParse({ ...real, kind }).success, kind).toBe(false);
    }
  });

  it('the release reason sent today is the only one; a new reason is a new version', () => {
    const real = DOOR_MESSAGES[7]!.real;
    expect(publicApi.StockReleaseMessageV1Schema.safeParse({ ...real, reason: 'expired' }).success).toBe(false);
  });

  it('the code-check answer is a verdict, and only one of the two', () => {
    const S = publicApi.CodeCheckAnswerV1Schema;
    expect(S.safeParse({ ok: true, verdict: 'non_confirme' }).success).toBe(true);
    expect(S.safeParse({ ok: true, verdict: 'peut-etre' }).success).toBe(false);
    expect(S.safeParse({ ok: true, resultat: 'confirme' }).success).toBe(false);
    expect(S.safeParse({ ok: false, verdict: 'confirme' }).success).toBe(false);
  });

  it('the return answer: a list on « confirme » only, each order once, one package at most', () => {
    const S = publicApi.ReturnCheckAnswerV1Schema;
    expect(S.safeParse({ ok: true, verdict: 'confirme', orderIds: [ORDER] }).success, 'one article').toBe(true);
    expect(S.safeParse({ ok: true, verdict: 'non_confirme' }).success).toBe(true);
    // A refusal names nothing, and a confirmation always names what it covers.
    expect(S.safeParse({ ok: true, verdict: 'non_confirme', orderIds: [ORDER] }).success).toBe(false);
    expect(S.safeParse({ ok: true, verdict: 'confirme' }).success).toBe(false);
    expect(S.safeParse({ ok: true, verdict: 'confirme', orderIds: [] }).success).toBe(false);
    expect(S.safeParse({ ok: true, verdict: 'confirme', orderIds: [ORDER, ORDER] }).success).toBe(false);
    expect(S.safeParse({ ok: true, verdict: 'confirme', orderIds: [''] }).success).toBe(false);
    const dix = Array.from({ length: 10 }, (_, i) => `${ORDER}-${i}`);
    expect(S.safeParse({ ok: true, verdict: 'confirme', orderIds: dix }).success).toBe(true);
    expect(S.safeParse({ ok: true, verdict: 'confirme', orderIds: [...dix, `${ORDER}-10`] }).success).toBe(false);
    expect(S.safeParse({ ok: false, verdict: 'confirme', orderIds: [ORDER] }).success).toBe(false);
    expect(S.safeParse({ ok: true, verdict: 'peut-etre' }).success).toBe(false);
    // The pickup check's answer is unchanged: it never carries a list.
    expect(publicApi.CodeCheckAnswerV1Schema.safeParse({ ok: true, verdict: 'confirme', orderIds: [ORDER] }).success).toBe(false);
  });

  it('the pickup-state ask names the order only: no code, no rider, no command; Séra answers it with the pickup check’s own verdict', () => {
    const S = publicApi.PickupStateAskV1Schema;
    expect(S.safeParse({ orderId: '' }).success).toBe(false);
    for (const extra of [
      { code: 'K7Q-4MZ' },
      { pickupVerificationCode: '9911' },
      { buyerDropCode: '4821' },
      { command_id: `cmd-boutik-etat-${ORDER}` },
      { riderId: 'rider-0001' },
      { custodian: 'rider-0001' },
    ]) {
      const r = S.safeParse({ orderId: ORDER, ...extra });
      expect(r.success, Object.keys(extra)[0]).toBe(false);
      expect(JSON.stringify(r.error?.issues), 'the refusal names the field').toContain(Object.keys(extra)[0]!);
    }
    // The answer is CodeCheckAnswerV1, unchanged: a verdict, nothing about the rider or the parcel.
    expect(publicApi.CodeCheckAnswerV1Schema.safeParse({ ok: true, verdict: 'non_confirme' }).success).toBe(true);
    expect(publicApi.CodeCheckAnswerV1Schema.safeParse({ ok: true, verdict: 'confirme', riderId: 'rider-0001' }).success).toBe(false);
  });

  it('the transit stages are the two Séra sends', () => {
    const real = DOOR_MESSAGES[2]!.real;
    expect(publicApi.TransitMessageV1Schema.safeParse({ ...real, stage: 'arrivee' }).success).toBe(true);
    expect(publicApi.TransitMessageV1Schema.safeParse({ ...real, stage: 'livree' }).success).toBe(false);
  });
});

const ENVELOPE = {
  command_id: `eligibility-${ORDER}`,
  correlation_id: `corr-${ORDER}`,
  aggregateVersion: 7,
  actor: 'custody-service:e1',
  serverTime: AT,
  version: '1',
};

// Séra custody spine, confirmDropAndEmitEligibility.
const VALIDATED = {
  order_id: ORDER,
  task_id: `task-${ORDER}`,
  validation_id: `val-${ORDER}`,
  result: 'validated',
  settlement_eligibility: true,
  supplier_ref: 'sup-0001',
};

describe('delivery.validated.v1 — « delivered », exactly as Séra emits it', () => {
  it('the real signal parses, name bound to payload', () => {
    expect(
      publicApi.DeliveryValidatedEventSchema.safeParse({ name: 'delivery.validated.v1', envelope: ENVELOPE, payload: VALIDATED }).success,
    ).toBe(true);
    for (const other of ['delivery.refused.v1', 'delivery.held_for_review.v1']) {
      expect(publicApi.DeliveryValidatedEventSchema.safeParse({ name: other, envelope: ENVELOPE, payload: VALIDATED }).success, other).toBe(false);
    }
  });

  it('refuses the signal without the supplier reference: a payee of nobody is never recorded', () => {
    const { supplier_ref: _s, ...sans } = VALIDATED;
    expect(publicApi.DeliveryValidatedPayloadSchema.safeParse(sans).success).toBe(false);
    expect(publicApi.DeliveryValidatedPayloadSchema.safeParse({ ...VALIDATED, supplier_ref: '' }).success).toBe(false);
  });

  it('refuses every field it does not name: money, people, codes', () => {
    for (const extra of [
      { amount: 12_000 },
      { supplierPayable: 9_500 },
      { buyerTotal: 12_500 },
      { supplierName: 'Atelier Bazin' },
      { supplierPhone: '+226 70 00 00 00' },
      { riderId: 'rider-0001' },
      { buyerPhone: '+226 70 00 00 00' },
      { buyerDropCode: '4821' },
    ]) {
      const r = publicApi.DeliveryValidatedPayloadSchema.safeParse({ ...VALIDATED, ...extra });
      expect(r.success, Object.keys(extra)[0]).toBe(false);
      expect(JSON.stringify(r.error?.issues), 'the refusal names the field').toContain(Object.keys(extra)[0]!);
    }
  });

  it('result and eligibility are fixed', () => {
    expect(publicApi.DeliveryValidatedPayloadSchema.safeParse({ ...VALIDATED, result: 'rejected' }).success).toBe(false);
    expect(publicApi.DeliveryValidatedPayloadSchema.safeParse({ ...VALIDATED, settlement_eligibility: false }).success).toBe(false);
  });
});

// Séra custody spine: the four places it emits delivery.refused.v1.
const REFUSED_FORMS: Record<string, Record<string, unknown>> = {
  'refused at pickup': {
    order_id: ORDER, task_id: `task-${ORDER}`, rejection: 'pickup_refusal', fault_class: 'seller', failed_checks: ['item_matches_listing'],
  },
  'proof rejected': {
    order_id: ORDER, task_id: `task-${ORDER}`, result: 'rejected', reasons: ['photo_unreadable'],
  },
  'refused at the door for a fault': {
    order_id: ORDER, task_id: `task-${ORDER}`, rejection: 'valid_rejection', fault_class: 'seller',
  },
  'refused by the buyer': {
    order_id: ORDER, task_id: `task-${ORDER}`, family: 'return', reason_code: 'change_of_mind', fault_class: 'buyer', fee_retained: true,
  },
};

describe('delivery.refused.v1 — « refused », its four forms and nothing else', () => {
  it.each(Object.entries(REFUSED_FORMS))('%s parses, name bound to payload', (_n, payload) => {
    expect(publicApi.DeliveryRefusedEventSchema.safeParse({ name: 'delivery.refused.v1', envelope: ENVELOPE, payload }).success).toBe(true);
    expect(publicApi.DeliveryRefusedEventSchema.safeParse({ name: 'delivery.validated.v1', envelope: ENVELOPE, payload }).success).toBe(false);
  });

  it.each(
    Object.entries(REFUSED_FORMS).flatMap(([n, p]) => Object.keys(p).map((k) => [`${n} without ${k}`, p, k] as const)),
  )('%s is refused', (_label, payload, key) => {
    const { [key]: _gone, ...rest } = payload;
    expect(publicApi.DeliveryRefusedPayloadSchema.safeParse(rest).success).toBe(false);
  });

  it.each(Object.entries(REFUSED_FORMS))('%s refuses a field it does not name: money, people, codes', (_n, payload) => {
    for (const extra of [
      { amount: 12_000 },
      { refundAmount: 12_000 },
      { supplier_ref: 'sup-0001' },
      { riderId: 'rider-0001' },
      { buyerPhone: '+226 70 00 00 00' },
      { buyerDropCode: '4821' },
    ]) {
      const r = publicApi.DeliveryRefusedPayloadSchema.safeParse({ ...payload, ...extra });
      expect(r.success, Object.keys(extra)[0]).toBe(false);
      expect(JSON.stringify(r.error?.issues), 'the refusal names the field').toContain(Object.keys(extra)[0]!);
    }
  });

  it('a fifth form is refused', () => {
    for (const fifth of [
      { order_id: ORDER, task_id: `task-${ORDER}`, rejection: 'lost' },
      { order_id: ORDER, task_id: `task-${ORDER}`, result: 'failed' },
      { order_id: ORDER, task_id: `task-${ORDER}` },
    ]) {
      expect(publicApi.DeliveryRefusedPayloadSchema.safeParse(fifth).success, JSON.stringify(fifth)).toBe(false);
    }
  });

  it('the fault class, the family and the reason code are the canon values', () => {
    const buyer = REFUSED_FORMS['refused by the buyer']!;
    expect(publicApi.DeliveryRefusedPayloadSchema.safeParse({ ...buyer, fault_class: 'nobody' }).success).toBe(false);
    expect(publicApi.DeliveryRefusedPayloadSchema.safeParse({ ...buyer, family: 'failed' }).success).toBe(false);
    expect(publicApi.DeliveryRefusedPayloadSchema.safeParse({ ...buyer, reason_code: 'whatever' }).success).toBe(false);
    expect(publicApi.DeliveryRefusedPayloadSchema.safeParse({ ...buyer, fee_retained: 'yes' }).success).toBe(false);
  });
});

/**
 * The supplier number's shape — the founder's ruling of 2026-12-06 (batch 20
 * choices card, after he checked his live numbers: « numbers are all like
 * F-0012 »): letters without accents, digits and dashes, no space, 1 to 256
 * characters. The same rule on both messages that carry it.
 */
describe('the supplier number: letters without accents, digits and dashes, no space, 1 to 256', () => {
  const FITS = ['F-0012', 'supplier-founder-001', 'sup-0001', 'A', '7', 'F'.repeat(256)];
  const REFUSED = [
    '', 'Awa Traoré', 'F 0012', ' F-0012', 'F-0012 ', 'F_0012', "O'Brien", 'Fournisseur-é', 'F.0012', 'F/0012', 'F\t0012', 'F'.repeat(257),
    // A line break anywhere, so a flag added later (multiline) cannot let a
    // second line ride behind a good first one; letters that only match
    // A-Z under a case-insensitive Unicode flag (long s, Kelvin sign).
    'F-0012\n', '\nF-0012', 'F-0012\r\n', 'F-0012\nAwa Traoré', '\u017F', '\u212A-0012',
  ];
  const readiness = (supplierRef: string) => ({ orderId: ORDER, ready: true, asOf: AT, supplierRef });
  const validated = (supplier_ref: string) => ({ ...VALIDATED, supplier_ref });

  it('every number shaped like his parses on both messages, unchanged', () => {
    for (const ref of FITS) {
      const r = publicApi.ReadinessMessageV1Schema.safeParse(readiness(ref));
      expect(r.success, `readiness ${ref}`).toBe(true);
      expect(r.success && r.data.supplierRef, `readiness keeps ${ref} as written`).toBe(ref);
      const v = publicApi.DeliveryValidatedPayloadSchema.safeParse(validated(ref));
      expect(v.success, `validated ${ref}`).toBe(true);
      expect(v.success && v.data.supplier_ref, `validated keeps ${ref} as written`).toBe(ref);
    }
  });

  it('a name, a space, an accent, an apostrophe, any other sign, or a 257th character is refused on both', () => {
    for (const ref of REFUSED) {
      const r = publicApi.ReadinessMessageV1Schema.safeParse(readiness(ref));
      expect(r.success, `readiness ${JSON.stringify(ref)}`).toBe(false);
      expect(r.success ? [] : [...new Set(r.error.issues.map((i) => i.path.join('.')))], `readiness ${JSON.stringify(ref)} refused on its own field`).toEqual(['supplierRef']);
      const v = publicApi.DeliveryValidatedPayloadSchema.safeParse(validated(ref));
      expect(v.success, `validated ${JSON.stringify(ref)}`).toBe(false);
      expect(v.success ? [] : [...new Set(v.error.issues.map((i) => i.path.join('.')))], `validated ${JSON.stringify(ref)} refused on its own field`).toEqual(['supplier_ref']);
    }
  });

  it('readiness may still leave the number out when Boutik+ does not know the supplier', () => {
    expect(publicApi.ReadinessMessageV1Schema.safeParse({ orderId: ORDER, ready: true, asOf: AT }).success).toBe(true);
  });
});
