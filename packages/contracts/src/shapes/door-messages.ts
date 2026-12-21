import { z } from 'zod';
import { PaymentModeSchema } from '../enums.js';
import { IdSchema, IsoTimestampSchema, SupplierRefSchema } from './common.js';
import { PACKAGE_ORDERS_MAX } from '../money/package-fee.js';
import { OrderPackageSchema } from './package.js';

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * MESSAGES-PARTAGES-1 (canon v3.30.0) — the nine DOOR MESSAGES between the
 * apps, each with one strict, versioned shape. A tenth since v3.31.0: the
 * return check's own answer (message 10). An eleventh since v3.43.0: Boutik+
 * asking whether the pickup code was accepted (message 11, at the end of this
 * file).
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * Founder-approved 2026-11-28 (decision card « Shape them as they are »): the
 * nine messages each app wrote by hand at both ends get ONE shape here, with
 * exactly the fields they carry on the wire today — no event wrapper, a
 * version in each name, and not one byte of what travels changes. Execution
 * Contract §3: « Producer/consumer conformance tests run in CI. »
 *
 * HOW BOTH ENDS USE THEM. The sender parses its own message against the
 * shape BEFORE it sends, so a renamed or extra field stops in the sender's
 * tests rather than on the road. The receiver parses ON ARRIVAL; a field the
 * shape does not name is refused. A receiver keeps its own answers and its
 * own bounds (lengths, clock checks): these shapes add no number, and they
 * replace no door's existing refusal.
 *
 * WHAT IS DELIBERATELY LEFT OUT. Séra's two intake doors also accept
 * `unfunded`, `ready: false` and a `stale` flag. No app sends them, so the
 * shapes do not name them: a door that parses these accepts exactly what is
 * sent.
 *
 * NO MONEY FIELD of their own on any of them (Law #2: no app computes or
 * restates another domain's amounts). The ONE exception is what message 6
 * carries inside: the provider's own door-payment confirmation, figures and
 * all, unchanged, computed by no app and judged by custody's spine (see
 * message 6 below). The ONE supplier field is `supplierRef` on the readiness
 * message — see the founder's ruling on that field below.
 */

/**
 * 1 · Shop+ → Séra (`/intake/funding`). This order is paid (`funded`), or it
 * is `cancelled`: how it is paid, and when Shop+ saw it. Séra's gate asks
 * « funded per mode? », never « how much? » (SE-I09). `package` is present
 * only when the order travels with others, and then it lists this order
 * (Séra refuses a package that does not).
 */
export const FundingMessageV1Schema = z
  .object({
    orderId: IdSchema,
    status: z.enum(['funded', 'cancelled']),
    paymentMode: PaymentModeSchema,
    asOf: IsoTimestampSchema,
    package: OrderPackageSchema.optional(),
  })
  .strict()
  .refine((m) => m.package === undefined || m.package.orderIds.includes(m.orderId), {
    message: 'an order travels in a package that lists it',
    path: ['package'],
  });
export type FundingMessageV1 = z.infer<typeof FundingMessageV1Schema>;

/**
 * 2 · Boutik+ → Séra (`/intake/readiness`). The supplier's parcel is ready
 * for pickup (B+I-06: « A Séra pickup MUST NOT be requested until
 * fulfillment is accepted and the supplier has confirmed package-ready »).
 * `ready` is always `true`: readiness is a fact, never withdrawn on this wire.
 *
 * `supplierRef` — THE FOUNDER'S RULING, 2026-11-28 (decision card « Yes, as
 * a bare number »): the supplier's reference number may travel between the
 * apps on TWO messages only — this one, so Séra sends the rider to the right
 * stall, and `delivery.validated.v1` (events.ts), so Shop+ knows whom to pay.
 * A bare reference, never a name or a phone, and never shown on a reseller or
 * a buyer screen (SP-I03). Every other door message refuses a supplier field
 * at its own level by construction (message 6's carried provider event is
 * judged by custody's spine, as before). Present when Boutik+ knows the
 * supplier. Its shape is `SupplierRefSchema` (letters without accents, digits
 * and dashes, no space, 1 to 256; founder 2026-12-06).
 *
 * NO READINESS EVIDENCE rides it: no photo, no `sellerReadinessChallenge`,
 * and never the `buyerDropCode` (Ten Laws #3).
 */
export const ReadinessMessageV1Schema = z
  .object({
    orderId: IdSchema,
    ready: z.literal(true),
    asOf: IsoTimestampSchema,
    supplierRef: SupplierRefSchema.optional(),
  })
  .strict();
export type ReadinessMessageV1 = z.infer<typeof ReadinessMessageV1Schema>;

/**
 * 3 · Séra → Shop+ (`/fulfillment/transit`). The rider is on the way
 * (`en_route`) or has arrived (`arrivee`). Séra's clock. The buyer's
 * tracking reads it; it is never a delivery: only the drop code and
 * `delivery.validated.v1` say delivered.
 */
export const TransitMessageV1Schema = z
  .object({
    orderId: IdSchema,
    stage: z.enum(['en_route', 'arrivee']),
    asOf: IsoTimestampSchema,
  })
  .strict();
export type TransitMessageV1 = z.infer<typeof TransitMessageV1Schema>;

/**
 * 4 · Shop+ → Séra custody (`/produce-shop/secrets/arm`). The buyer's
 * handover code for the rider's last step. Only `buyer_drop_code` is armed at
 * this door; the other three secrets of §5.4 are never sent on it. The
 * secret travels service to service only, and is never shown to the seller
 * (Ten Laws #3).
 */
export const DropCodeArmMessageV1Schema = z
  .object({
    orderId: IdSchema,
    command_id: z.string().min(1),
    kind: z.literal('buyer_drop_code'),
    secret: z.string().min(1),
  })
  .strict();
export type DropCodeArmMessageV1 = z.infer<typeof DropCodeArmMessageV1Schema>;

/**
 * 5 · Shop+ → Séra custody (`/produce-shop/door-reference`). The payment
 * reference the buyer will pay at the door. A reference, never an amount.
 */
export const DoorReferenceMessageV1Schema = z
  .object({
    orderId: IdSchema,
    command_id: z.string().min(1),
    reference: z.string().min(1),
  })
  .strict();
export type DoorReferenceMessageV1 = z.infer<typeof DoorReferenceMessageV1Schema>;

/**
 * 6 · Shop+ → Séra custody (`/produce-shop/door-signal`). The provider
 * confirmed the door payment: `event` is the provider's own
 * `payment.door_leg_confirmed.v1`, carried inside unchanged; its envelope's
 * `serverTime` is the provider's own payment instant (see EventEnvelopeSchema). Its shape stays
 * an open record HERE on purpose: Shop+ parses it as a platform event before
 * it stores it, and custody's spine judges it and answers by name. Binding it
 * here would move that judgement to the shape and change custody's answer.
 */
export const DoorSignalMessageV1Schema = z
  .object({
    orderId: IdSchema,
    command_id: z.string().min(1),
    event: z.record(z.string(), z.unknown()),
  })
  .strict();
export type DoorSignalMessageV1 = z.infer<typeof DoorSignalMessageV1Schema>;

/**
 * 7 · Shop+ → Boutik+ (`/fulfillment/stock-hold`). Hold one unit while the
 * buyer pays. Boutik+ owns the stock; Shop+ names the product version, its
 * own reservation and its own order.
 */
export const StockHoldMessageV1Schema = z
  .object({
    productVersionId: IdSchema,
    reservationId: IdSchema,
    orderId: IdSchema,
  })
  .strict();
export type StockHoldMessageV1 = z.infer<typeof StockHoldMessageV1Schema>;

/**
 * 8 · Shop+ → Boutik+ (`/fulfillment/stock-hold/release`). Let go of that
 * unit. Today the one reason sent is `payment_failed`; a new reason is a new
 * version of this shape.
 */
export const StockReleaseMessageV1Schema = z
  .object({
    productVersionId: IdSchema,
    reservationId: IdSchema,
    reason: z.literal('payment_failed'),
  })
  .strict();
export type StockReleaseMessageV1 = z.infer<typeof StockReleaseMessageV1Schema>;

/**
 * 9 · Boutik+ → Séra (`/intake/ramassage/verify` and `/intake/retour/verify`).
 * « Is this the rider's pickup code? » and « Is this the return code? » share
 * ONE ask. The code is the `pickupVerificationCode` (or the return's), typed
 * by the supplier; it is never the `buyerDropCode`. The pickup check's answer
 * is `CodeCheckAnswerV1`: Séra's verdict only — no rider, no custody state,
 * no amount. The return check answers with message 10 (since v3.31.0).
 */
export const CodeCheckAskV1Schema = z
  .object({
    command_id: z.string().min(1),
    orderId: IdSchema,
    code: z.string().min(1),
  })
  .strict();
export type CodeCheckAskV1 = z.infer<typeof CodeCheckAskV1Schema>;

export const CodeCheckAnswerV1Schema = z
  .object({
    ok: z.literal(true),
    verdict: z.enum(['confirme', 'non_confirme']),
  })
  .strict();
export type CodeCheckAnswerV1 = z.infer<typeof CodeCheckAnswerV1Schema>;

/**
 * 10 · Séra → Boutik+ (the answer of `/intake/retour/verify` only), canon
 * v3.31.0. Founder-approved 2026-12-01 (decision card « Yes, add the list »):
 * the return check's answer names the articles the supplier's confirmation
 * covers, so Boutik+ marks, and puts back on sale, exactly those.
 *
 * `orderIds` rides on `confirme` only: the order numbers of the bag this
 * confirmation covers, each once, at most one package's worth. Nothing else —
 * no rider, no custody state, no amount, no name, no code. `non_confirme`
 * names nothing. The receiver still keeps only the listed orders that are its
 * supplier's own. The pickup check keeps `CodeCheckAnswerV1`, unchanged.
 */
export const ReturnCheckAnswerV1Schema = z.discriminatedUnion('verdict', [
  z
    .object({
      ok: z.literal(true),
      verdict: z.literal('confirme'),
      orderIds: z
        .array(IdSchema)
        .min(1)
        .max(PACKAGE_ORDERS_MAX)
        .refine((ids) => new Set(ids).size === ids.length, 'an order is listed once'),
    })
    .strict(),
  z
    .object({
      ok: z.literal(true),
      verdict: z.literal('non_confirme'),
    })
    .strict(),
]);
export type ReturnCheckAnswerV1 = z.infer<typeof ReturnCheckAnswerV1Schema>;

/**
 * 11 · Boutik+ → Séra (`/intake/ramassage/etat`), canon v3.43.0.
 * Founder-approved 2026-12-21 (decision card « Yes, add it »): « was the
 * rider's pickup code for this order accepted? » Boutik+ asks it when its own
 * record of the pickup check cannot tell. The ask names the order only — no
 * code, no rider, no command: it reads, it changes nothing.
 *
 * Séra answers with `CodeCheckAnswerV1`, unchanged: `confirme` when a pickup
 * code was accepted for this order, `non_confirme` when Séra knows the order
 * and none was. An order Séra holds nothing for is the door's own refusal,
 * not a verdict.
 */
export const PickupStateAskV1Schema = z
  .object({
    orderId: IdSchema,
  })
  .strict();
export type PickupStateAskV1 = z.infer<typeof PickupStateAskV1Schema>;
