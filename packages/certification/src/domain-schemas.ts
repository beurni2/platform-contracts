import { z } from 'zod';
import {
  DeliveryValidatedPayloadSchema,
  FcfaSchema,
  IdSchema,
  PaymentLegStatusSchema,
  ReadinessMessageV1Schema,
  SupplyProjectionSchema,
} from '@platform/contracts';
import type { CertifiableDomain } from './adapter.js';

/**
 * Per-domain event payload schemas for the E1 certification suite —
 * composed STRICTLY from pinned @platform/contracts shapes. They live here
 * at E1 and are promoted into `contracts/` by deliberate version bump when
 * frozen (Contract §2.2). §3 behavior 8 identity-checks an adapter's
 * declared producerSchema against this registry: the mock and the live
 * producer must declare the SAME schema.
 */
/**
 * E1-ASSEMBLY ALIGNMENT (flagged in JOURNAL.md, founder-reviewable):
 * the deployed payment consumer (shop-plus OrderSpine, founder-reviewed
 * WO-1.1) parses top-level `amount`/`status` — the shape the sandbox
 * provider mock actually emits. The prior nested `{orderId, paymentAttemptId,
 * leg}` shape was a WO-1.0 scaffold no deployed producer or consumer uses; a
 * mock certified against it would hide the real contract (§3: "a green run
 * against an obedient mock is not evidence").
 */
export const PaymentLegEventPayloadSchema = z
  .object({
    provider: z.string().min(1),
    payment_attempt_id: IdSchema,
    collectRef: z.string().min(1),
    amount: FcfaSchema,
    fee: FcfaSchema,
    status: PaymentLegStatusSchema,
    order_id: IdSchema,
    /**
     * MESSAGES-PARTAGES-1 (canon v3.30.0, founder-approved 2026-11-28): yes or
     * no, as the founder's sandbox test button sends it (`false`). It was a
     * count here, which no real sender writes (only the apps' stand-ins did,
     * and they move to yes or no with this version). No app reads it.
     */
    redelivery: z.boolean(),
  })
  .strict();

/**
 * MESSAGES-PARTAGES-1 — the provider's refund confirmation has its OWN shape,
 * as the sandbox test button sends it: the refund's key and the provider's
 * refund reference, the collection it came from, the amount asked. It never
 * had one here. When the founder chooses the real provider, its messages are
 * translated into these shapes at Shop+'s door, so that open decision stays
 * open.
 */
export const PaymentRefundEventPayloadSchema = z
  .object({
    provider: z.string().min(1),
    refund_key: z.string().min(1),
    refundRef: z.string().min(1),
    collectRef: z.string().min(1),
    amount: FcfaSchema,
    fee: FcfaSchema,
    status: z.literal('refunded'),
    order_id: IdSchema,
    redelivery: z.boolean(),
  })
  .strict();

/** The payment-provider domain's yardstick: a leg confirmation or a refund confirmation. */
export const PaymentProviderEventPayloadSchema = z.union([
  PaymentLegEventPayloadSchema,
  PaymentRefundEventPayloadSchema,
]);

/**
 * E1-ASSEMBLY ALIGNMENT (flagged in JOURNAL.md, founder-reviewable):
 * the live settlement-eligibility producer (sera CustodySpine,
 * founder-reviewed WO-1.3) emits an amount-free signal — SE-I09: Séra never
 * computes proceeds; commerce-core copies amounts from the Quote on its
 * side. The prior payload carried a SettlementObligation WITH an amount in a
 * Séra-produced event, which the live producer must never emit (Ten Laws #2).
 *
 * MESSAGES-PARTAGES-1 (canon v3.30.0): the yardstick IS the canon
 * `delivery.validated.v1` payload, `supplier_ref` included, as the live
 * producer sends it. A copy here had drifted one field short.
 */
export const EligibilityEventPayloadSchema = DeliveryValidatedPayloadSchema;

/**
 * Promoted to @platform/contracts at v0.4.0 (§2.2 single definition) —
 * re-exported here so the domain registry and existing imports keep working.
 */
export const SupplyProjectionEventPayloadSchema = SupplyProjectionSchema;

/**
 * MESSAGES-PARTAGES-1 (canon v3.30.0): the yardstick IS the canon readiness
 * message Boutik+ sends Séra (`orderId`, `ready`, `asOf`, `supplierRef`). The
 * drawing it replaces (`packageId`, `readinessConfirmed`, `at`) was sent by
 * no app.
 */
export const ReadinessEventPayloadSchema = ReadinessMessageV1Schema;

export const DOMAIN_PAYLOAD_SCHEMAS: Readonly<Record<CertifiableDomain, z.ZodType>> = {
  'payment-provider': PaymentProviderEventPayloadSchema,
  eligibility: EligibilityEventPayloadSchema,
  'supply-projection': SupplyProjectionEventPayloadSchema,
  readiness: ReadinessEventPayloadSchema,
};
