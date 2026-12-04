import type { Catalog, CatalogEntry, ScreenClass } from './catalog.js';

/**
 * French Voice copy-lint (Execution Contract §10.5, CI-checkable form).
 * Fails on exactly the four conditions:
 *   (a) banned-register token in customer copy
 *   (b) register mismatch — marketing/urgency token in a money string, or
 *       ledger/finance jargon in a selling string
 *   (c) reading-level budget exceeded for the entry's screen class
 *   (d) a Mooré/Dioula token in a `register: money` or `class: instruction`
 *       string (including a moore/dioula variant carried on such an entry)
 * Token lists and budgets are maintained data files, not hardcoded regexes.
 */

export type LintCondition =
  | 'banned_register_token'
  | 'register_mismatch'
  | 'reading_level'
  | 'local_language_in_money_or_instruction';

export interface LintViolation {
  key: string;
  condition: LintCondition;
  message: string;
}

export interface LintReport {
  ok: boolean;
  checkedEntries: number;
  violations: LintViolation[];
}

export interface LintData {
  bannedRegisterTokens: readonly string[];
  marketingUrgencyTokens: readonly string[];
  financeJargonTokens: readonly string[];
  localLanguageTokens: readonly string[];
  readingBudgets: Readonly<Partial<Record<ScreenClass, { maxWordsPerSentence: number; maxAvgSyllablesPerWord: number }>>>;
  /** D18: budgets bind only sentences with at least this many words. */
  minWordsForBudget: number;
  /** D18: these screen classes are exempt from reading-level budgets entirely. */
  labelClasses: readonly ScreenClass[];
}

function tokenPattern(token: string): RegExp {
  const escaped = token.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
  return new RegExp(`(?<!\\p{L})${escaped}(?!\\p{L})`, 'iu');
}

/**
 * Cyrillic, Greek and Armenian letters drawn like Latin ones, and the dotless
 * ı. French copy never needs them, and « sеquestre » typed with a Cyrillic е
 * looks like the banned word on every screen, so it is read as the banned word.
 */
const SOSIES: Readonly<Record<string, string>> = {
  а: 'a', е: 'e', о: 'o', р: 'p', с: 'c', у: 'y', х: 'x', і: 'i', ј: 'j', ѕ: 's', һ: 'h', ԁ: 'd', ԛ: 'q', ԝ: 'w',
  А: 'A', В: 'B', Е: 'E', К: 'K', М: 'M', Н: 'H', О: 'O', Р: 'P', С: 'C', Т: 'T', Х: 'X', У: 'Y', І: 'I', Ј: 'J', Ѕ: 'S',
  α: 'a', ε: 'e', ι: 'i', κ: 'k', ν: 'v', ο: 'o', ρ: 'p', τ: 't', υ: 'u', χ: 'x',
  Α: 'A', Β: 'B', Ε: 'E', Ζ: 'Z', Η: 'H', Ι: 'I', Κ: 'K', Μ: 'M', Ν: 'N', Ο: 'O', Ρ: 'P', Τ: 'T', Υ: 'Y', Χ: 'X',
  ӏ: 'l', Ӏ: 'I', օ: 'o', ı: 'i',
};

/**
 * Both sides are compared FOLDED: invisible format characters (soft hyphen,
 * zero-width space and joiners) removed, every apostrophe a keyboard offers
 * (’ ‘ ʼ ´) read as the straight one, wide letters read as the plain ones,
 * accents removed, and only THEN look-alike letters read as the Latin ones —
 * an accented look-alike (Greek έ for é) has lost its accent by then, so it
 * is found. A phone keyboard's « sequestre », or « séquestre » with a soft
 * hyphen or a look-alike letter hidden inside, is still the banned word, and
 * one list entry covers every way of typing it.
 */
function plier(s: string): string {
  return s
    .replace(/\p{Cf}/gu, '')
    .replace(/[\u2018\u2019\u02BC\u00B4]/gu, "'")
    .normalize('NFKC')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[\p{Script=Cyrillic}\p{Script=Greek}\p{Script=Armenian}\u0131]/gu, (c) => SOSIES[c] ?? c)
    .normalize('NFC');
}

export function findToken(text: string, tokens: readonly string[]): string | undefined {
  const folded = plier(text);
  return tokens.find((token) => tokenPattern(plier(token)).test(folded));
}

/** Sentence split for the reading heuristic: ., !, ?, … end a sentence. */
export function splitSentences(text: string): string[] {
  return text
    .split(/[.!?…]+/u)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

export function words(sentence: string): string[] {
  return sentence
    .split(/\s+/u)
    .map((w) => w.trim())
    .filter((w) => /\p{L}/u.test(w));
}

/** Rough French syllable estimate: count vowel groups, minimum one. */
export function estimateSyllables(word: string): number {
  const groups = word
    .normalize('NFC')
    .toLowerCase()
    .match(/[aàâäeéèêëiîïoôöuùûüyœæ]+/gu);
  return Math.max(1, groups?.length ?? 0);
}

function textFields(entry: CatalogEntry): Array<{ field: string; text: string }> {
  const fields: Array<{ field: string; text: string }> = [{ field: 'fr', text: entry.fr }];
  if (entry.moore !== undefined) fields.push({ field: 'moore', text: entry.moore });
  if (entry.dioula !== undefined) fields.push({ field: 'dioula', text: entry.dioula });
  return fields;
}

export function lintCatalog(catalog: Catalog, data: LintData): LintReport {
  const violations: LintViolation[] = [];

  for (const entry of catalog) {
    // (a) banned-register tokens — customer copy is the whole catalog.
    for (const { field, text } of textFields(entry)) {
      const hit = findToken(text, data.bannedRegisterTokens);
      if (hit !== undefined) {
        violations.push({
          key: entry.key,
          condition: 'banned_register_token',
          message: `banned-register token « ${hit} » in ${field}: "${text}"`,
        });
      }
    }

    // (b) register mismatch — every text variant of the entry is the string.
    if (entry.register === 'money') {
      for (const { field, text } of textFields(entry)) {
        const hit = findToken(text, data.marketingUrgencyTokens);
        if (hit !== undefined) {
          violations.push({
            key: entry.key,
            condition: 'register_mismatch',
            message: `marketing/urgency token « ${hit} » in a register:money string (${field}): "${text}"`,
          });
        }
      }
    }
    if (entry.register === 'selling') {
      for (const { field, text } of textFields(entry)) {
        const hit = findToken(text, data.financeJargonTokens);
        if (hit !== undefined) {
          violations.push({
            key: entry.key,
            condition: 'register_mismatch',
            message: `ledger/finance jargon « ${hit} » in a register:selling string (${field}): "${text}"`,
          });
        }
      }
    }

    // (c) reading-level budget for the entry's screen class.
    // D18 (founder-signed 2026-07-10): label classes are exempt entirely;
    // elsewhere, budgets bind only sentences of minWordsForBudget+ words.
    const isLabelClass = data.labelClasses.includes(entry.screenClass);
    if (!isLabelClass) {
      const budget = data.readingBudgets[entry.screenClass];
      if (budget === undefined) {
        throw new Error(`reading-budgets data has no budget for non-label screen class: ${entry.screenClass}`);
      }
      for (const sentence of splitSentences(entry.fr)) {
        const sentenceWords = words(sentence);
        if (sentenceWords.length < data.minWordsForBudget) continue;
        if (sentenceWords.length > budget.maxWordsPerSentence) {
          violations.push({
            key: entry.key,
            condition: 'reading_level',
            message: `sentence of ${sentenceWords.length} words exceeds the ${entry.screenClass} budget of ${budget.maxWordsPerSentence}: "${sentence}"`,
          });
        }
        const avgSyllables =
          sentenceWords.reduce((sum, w) => sum + estimateSyllables(w), 0) / sentenceWords.length;
        if (avgSyllables > budget.maxAvgSyllablesPerWord) {
          violations.push({
            key: entry.key,
            condition: 'reading_level',
            message: `average ${avgSyllables.toFixed(2)} syllables/word exceeds the ${entry.screenClass} budget of ${budget.maxAvgSyllablesPerWord}: "${sentence}"`,
          });
        }
      }
    }

    // (d) Mooré/Dioula in money or instruction strings.
    const localForbidden = entry.register === 'money' || entry.screenClass === 'instruction';
    if (localForbidden) {
      const hit = findToken(entry.fr, data.localLanguageTokens);
      if (hit !== undefined) {
        violations.push({
          key: entry.key,
          condition: 'local_language_in_money_or_instruction',
          message: `Mooré/Dioula token « ${hit} » in a ${entry.register}/${entry.screenClass} string: "${entry.fr}"`,
        });
      }
      if (entry.moore !== undefined || entry.dioula !== undefined) {
        violations.push({
          key: entry.key,
          condition: 'local_language_in_money_or_instruction',
          message: `moore/dioula variant carried on a ${entry.register}/${entry.screenClass} entry — money and instruction strings stay French`,
        });
      }
    }
  }

  return { ok: violations.length === 0, checkedEntries: catalog.length, violations };
}

export function formatLintReport(report: LintReport): string {
  if (report.ok) {
    return `copy-lint OK: ${report.checkedEntries} entries, 0 violations`;
  }
  const lines = [
    `copy-lint FAILED: ${report.violations.length} violation(s) across ${report.checkedEntries} entries`,
  ];
  for (const v of report.violations) {
    lines.push(`  [${v.condition}] ${v.key}: ${v.message}`);
  }
  return lines.join('\n');
}
