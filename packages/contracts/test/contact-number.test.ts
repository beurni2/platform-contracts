import { describe, expect, it } from 'vitest';
import { CONTACT_NUMBER_PATTERN_SOURCE, looksLikeContactNumber } from '../src/index.js';

// The literal Shop+ shipped in packages/supply-consumer/src/consumer.ts before the move (canon 3.37.0).
const SHOP_PLUS_FIRST = /(?<!\d[\s.\-/]?)(?:(?:\+|00)\s?226[\s.\-/]?)?[2567](?:[\s.\-/]?\d){7}(?![\s.\-/]?\d)/;
// The pattern canon 3.38.0 first shipped (bare 226 and a leading 0); a later widening must never drop what it caught.
const CANON_3_38_FIRST = /(?<!\d[\s.\-/]?)(?:(?:(?:\+|00)\s?)?226[\s.\-/]?|0[\s.\-/]?)?[2567](?:[\s.\-/]?\d){7}(?![\s.\-/]?\d)/;

/** Small deterministic generator (no Math.random), so a failure names a seed that replays. */
function suite(seed: number): () => number {
  let x = seed >>> 0;
  return () => {
    x = (x + 0x6d2b79f5) >>> 0;
    let t = x;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

describe('« looks like a phone number » — the one shared check', () => {
  it('is pinned: a change to the pattern is a canon release, never a silent edit', () => {
    expect(CONTACT_NUMBER_PATTERN_SOURCE).toBe(
      /(?<!\d[\s.\-/]?)(?:(?:(?:\+|00)\s?)?226[\s.\-/]?(?:0[\s.\-/]?)?|0[\s.\-/]?)?[2567](?:[\s.\-/]?\d){7}(?![\s.\-/]?\d)/.source,
    );
  });

  it('is never narrower than the patterns shipped before it (250 000 generated strings)', () => {
    const next = suite(20261208);
    const alphabet = '0123456789000222555666777 .-/+()aR';
    let firstMatched = 0;
    let earlierMatched = 0;
    for (let i = 0; i < 200_000; i += 1) {
      const n = 6 + Math.floor(next() * 14);
      let text = '';
      for (let j = 0; j < n; j += 1) text += alphabet[Math.floor(next() * alphabet.length)];
      if (SHOP_PLUS_FIRST.test(text)) {
        firstMatched += 1;
        expect(looksLikeContactNumber(text), text).toBe(true);
      }
      if (CANON_3_38_FIRST.test(text)) {
        earlierMatched += 1;
        expect(looksLikeContactNumber(text), text).toBe(true);
      }
    }
    // Phone-shaped strings too, so every prefix and separator the first pattern knew is exercised.
    const prefixes = ['', '+226', '+ 226', '00226', '00 226', '(+226)', 'tel ', 'Réf 1', '226', '0', '+226 0', '2260'];
    const seps = ['', ' ', '.', '-', '/', '  ', '--'];
    for (let i = 0; i < 50_000; i += 1) {
      let text = prefixes[Math.floor(next() * prefixes.length)]! + seps[Math.floor(next() * seps.length)]!;
      const digits = 7 + Math.floor(next() * 3);
      for (let j = 0; j < digits; j += 1) {
        text += String(Math.floor(next() * 10)) + (next() < 0.4 ? seps[Math.floor(next() * seps.length)]! : '');
      }
      if (SHOP_PLUS_FIRST.test(text)) {
        firstMatched += 1;
        expect(looksLikeContactNumber(text), text).toBe(true);
      }
      if (CANON_3_38_FIRST.test(text)) {
        earlierMatched += 1;
        expect(looksLikeContactNumber(text), text).toBe(true);
      }
    }
    // The property must have been exercised, not passed on an empty set.
    expect(firstMatched).toBeGreaterThan(5_000);
    expect(earlierMatched).toBeGreaterThan(firstMatched);
  });

  it('catches every shape a Burkina number takes', () => {
    for (const leak of [
      'appelez 70 12 34 56',
      '+226 70123456',
      '00226 70 12 34 56',
      'Tel: 25.30.40.50',
      'wa 76-54-32-10',
      '+226 5 6 1 2 3 4 5 6',
      'joindre 70/12/34/56',
      '(+226) 70 12 34 56',
      'Belle robe, appelez 70 12 34 56',
      '70123456',
      'mobile 65 12 34 56',
      '64123456',
      '0 76 10 20 30',
      '076102030',
      '226 76 10 20 30',
      '22676102030',
      '226-76-10-20-30',
      '+ 226 70 12 34 56',
      '00 226 70123456',
      '+226 0 76 10 20 30',
      '+2260 76 10 20 30',
      '00226 0 76102030',
      '226 0 76 10 20 30',
      '226076102030',
      'Bazin +226 0 70 12 34 56',
      '+226 (0) 76 10 20 30',
    ]) {
      expect(looksLikeContactNumber(leak), leak).toBe(true);
    }
  });

  it('lets digit-heavy product names through', () => {
    for (const name of [
      'Réf 2024-0001-77',
      'Lot 12345678',
      'Code-barres 6111234567890',
      'Série 2024-7012-3456',
      'Coque téléphone Samsung A12',
      'Pagne 6 yards',
      'Lot 012345678',
      '',
    ]) {
      expect(looksLikeContactNumber(name), name).toBe(false);
    }
  });

  it('STATED BOUND: text in a phone’s shape is matched even when it is not one (errs on the side of refusing)', () => {
    for (const shape of ['Lot 2026-09-12', 'Collection 2025-2026', 'Tailles 56 57 58 59', 'Lot 050123456', 'Livraison le 06/07/2025 9h', 'Réf 226-2024-0001']) {
      expect(looksLikeContactNumber(shape), shape).toBe(true);
    }
  });

  it('STATED BOUND: an opaque id can match — which fields are typed text is the caller’s choice', () => {
    expect(looksLikeContactNumber('b7875351-6d7a-4c1e-9f00-000000000000')).toBe(true);
  });

  it('keeps no state between calls (the pattern is not global)', () => {
    expect(looksLikeContactNumber('70 12 34 56')).toBe(true);
    expect(looksLikeContactNumber('70 12 34 56')).toBe(true);
    expect(looksLikeContactNumber('Pagne')).toBe(false);
  });
});
