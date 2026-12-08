/**
 * « Looks like a phone number » — ONE check for the two apps that need it.
 *
 * A supplier's typed text (a product name, a category) reaches resellers and
 * buyers. A Burkina phone number hidden in it would let a reseller be routed
 * around Boutik+ (SP-I03: supplier contact never shown). Shop+ refuses such a
 * product when it reads the supply feed; Boutik+ must warn the supplier at the
 * moment she types the name, or her product disappears from the shops in
 * silence. Both must judge with the SAME pattern, so it lives here.
 *
 * Moved from Shop+ (`packages/supply-consumer/src/consumer.ts`) byte for byte:
 * an optional +226 / 00226, then eight digits that start with 2 (a landline)
 * or 5, 6, 7 (a mobile), grouped by at most one space, dot, dash or slash —
 * « 70 12 34 56 », « +226 70123456 », « 25.30.40.50 » — and NOT part of a
 * longer grouped digit run (the lookbehind and lookahead each look one
 * separator past the digits), so « Réf 2024-0001-77 », « Lot 12345678 » and a
 * bar code are product names, not phone numbers.
 *
 * STATED BOUND: a date written « 2026-09-12 » has a landline's exact shape and
 * is matched — digits alone cannot tell the two apart, and the check errs on
 * the side of refusing. It judges ONE string; which fields are typed text and
 * which are references nobody types is the caller's knowledge, not this one's.
 * Not global, so `.test` keeps no state between calls.
 */
const CONTACT_NUMBER = /(?<!\d[\s.\-/]?)(?:(?:\+|00)\s?226[\s.\-/]?)?[2567](?:[\s.\-/]?\d){7}(?![\s.\-/]?\d)/;

/** The pattern's source text, so a change to it shows in the public-surface snapshot. */
export const CONTACT_NUMBER_PATTERN_SOURCE: string = CONTACT_NUMBER.source;

/** True when `text` holds something shaped like a Burkina phone number. */
export function looksLikeContactNumber(text: string): boolean {
  return CONTACT_NUMBER.test(text);
}
