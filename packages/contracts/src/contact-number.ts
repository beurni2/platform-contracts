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
 * First moved from Shop+ (`packages/supply-consumer/src/consumer.ts`), then
 * widened, never narrowed: eight digits that start with 2 (a landline) or
 * 5, 6, 7 (a mobile), grouped by at most one space, dot, dash or slash —
 * « 70 12 34 56 », « 25.30.40.50 » — written bare, after +226 / 00226 / 226
 * (with or without a 0 after it), or after a leading 0 — « +226 70123456 »,
 * « 226 70 12 34 56 », « +226 0 70 12 34 56 », « 0 70 12 34 56 » — the
 * spellings Shop+ counts as one person — and NOT part of a longer grouped
 * digit run (the lookbehind and lookahead each look one separator past the
 * digits), so « Réf 2024-0001-77 », « Lot 12345678 » and a bar code are
 * product names, not phone numbers. Every string the first pattern matched, this one matches
 * (the test proves it on random strings).
 *
 * STATED BOUND: it errs on the side of refusing. Text with a phone's shape is
 * matched even when it is not a phone — a date « 2026-09-12 », a season
 * « 2025-2026 », a run of sizes « 56 57 58 59 », a date whose day is 02, 05, 06
 * or 07 followed by one more number « 06/07/2025 9h », a reference that starts
 * with 226 « Réf 226-2024-0001 », a nine-digit run of 0 then 2, 5, 6 or 7,
 * an opaque id. Digits alone cannot tell them apart. It judges
 * ONE string; which fields are typed text and which are references nobody
 * types is the caller's knowledge, not this one's.
 * Not global, so `.test` keeps no state between calls.
 */
const CONTACT_NUMBER = /(?<!\d[\s.\-/]?)(?:(?:(?:\+|00)\s?)?226[\s.\-/]?(?:0[\s.\-/]?)?|0[\s.\-/]?)?[2567](?:[\s.\-/]?\d){7}(?![\s.\-/]?\d)/;

/** The pattern's source text, so a change to it shows in the public-surface snapshot. */
export const CONTACT_NUMBER_PATTERN_SOURCE: string = CONTACT_NUMBER.source;

/** True when `text` holds something shaped like a Burkina phone number. */
export function looksLikeContactNumber(text: string): boolean {
  return CONTACT_NUMBER.test(text);
}
