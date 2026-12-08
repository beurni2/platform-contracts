import { describe, expect, it } from 'vitest';
import { CONTACT_NUMBER_PATTERN_SOURCE, looksLikeContactNumber } from '../src/index.js';

describe('« looks like a phone number » — the one shared check', () => {
  it('is Shop+’s pattern, byte for byte (moved, not rewritten)', () => {
    // The literal Shop+ shipped in packages/supply-consumer/src/consumer.ts before the move.
    const shopPlus = /(?<!\d[\s.\-/]?)(?:(?:\+|00)\s?226[\s.\-/]?)?[2567](?:[\s.\-/]?\d){7}(?![\s.\-/]?\d)/;
    expect(CONTACT_NUMBER_PATTERN_SOURCE).toBe(shopPlus.source);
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
      '',
    ]) {
      expect(looksLikeContactNumber(name), name).toBe(false);
    }
  });

  it('STATED BOUND: a date in a landline’s shape is matched (errs on the side of refusing)', () => {
    expect(looksLikeContactNumber('Lot 2026-09-12')).toBe(true);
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
