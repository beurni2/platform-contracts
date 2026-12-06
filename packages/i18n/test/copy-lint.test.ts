import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { CatalogSchema } from '../src/catalog.js';
import { loadLintData } from '../src/data-loader.js';
import { estimateSyllables, findToken, lintCatalog, splitSentences } from '../src/lint.js';

const here = dirname(fileURLToPath(import.meta.url));
const seedCatalog = CatalogSchema.parse(
  JSON.parse(readFileSync(join(here, '..', 'catalog', 'catalog.json'), 'utf8')),
);
const negativeCatalog = CatalogSchema.parse(
  JSON.parse(readFileSync(join(here, '..', 'fixtures', 'negative-catalog.json'), 'utf8')),
);

describe('copy-lint — seed catalog (canonical Shop+ §6.1 checkout strings)', () => {
  it('the canonical money copy passes all four conditions', async () => {
    const data = await loadLintData();
    const report = lintCatalog(seedCatalog, data);
    expect(report.violations).toEqual([]);
    expect(report.ok).toBe(true);
    expect(report.checkedEntries).toBe(8);
  });

  it('the seed contains the required §6.1 strings, tagged register: money', () => {
    const byKey = new Map(seedCatalog.map((e) => [e.key, e]));
    expect(byKey.get('checkout.pay_now_line')?.fr).toBe('À payer maintenant : {X} FCFA');
    expect(byKey.get('checkout.pay_at_delivery_line')?.fr).toBe('À payer à la livraison : {Y} FCFA');
    // the 4th changed money string (Option B body) — its « {D} FCFA » suffix is asserted
    // too, so all four §6.1 money strings are guarded against a « F » regression, not three.
    expect(byKey.get('checkout.option_b.body')?.fr).toContain('({D} FCFA)');
    expect(byKey.get('checkout.replay_line')?.fr).toBe(
      "Vous payez {X} FCFA maintenant et {Y} FCFA à la livraison — d'accord ?",
    );
    // The founder's 2026-12-06 words: the fee is kept on a refusal of a conforming article, not on absence.
    expect(byKey.get('checkout.option_b.fee_warning')?.fr).toBe(
      'Frais de livraison non remboursables si vous refusez à la porte un article conforme.',
    );
    for (const entry of seedCatalog) {
      expect(entry.register).toBe('money');
      expect(entry.screenClass).toBe('checkout');
    }
  });
});

describe('copy-lint — NEGATIVE FIXTURE (must fail, and for the right reasons)', () => {
  it('fails the fixture catalog containing « Veuillez patienter » and « séquestre »', async () => {
    const data = await loadLintData();
    const report = lintCatalog(negativeCatalog, data);
    expect(report.ok).toBe(false);

    const conditions = new Set(report.violations.map((v) => v.condition));
    // All four §10.5 failure conditions are exercised:
    expect(conditions).toContain('banned_register_token');
    expect(conditions).toContain('register_mismatch');
    expect(conditions).toContain('reading_level');
    expect(conditions).toContain('local_language_in_money_or_instruction');

    const messages = report.violations.map((v) => `${v.key}: ${v.message}`).join('\n');
    expect(messages).toContain('bad.banned.veuillez');
    expect(messages).toContain('« veuillez »');
    expect(messages).toContain('bad.banned.sequestre');
    expect(messages).toContain('« séquestre »');
    expect(messages).toContain('bad.register_mismatch.money_with_urgency');
    expect(messages).toContain('bad.register_mismatch.selling_with_jargon');
    expect(messages).toContain('bad.reading_level.administrative_wall');
    expect(messages).toContain('bad.local_language.moore_in_money');
    expect(messages).toContain('bad.local_language.dioula_variant_on_instruction');
  });
});

describe('copy-lint — D18 label rule (founder-signed 2026-07-10)', () => {
  const entry = (key: string, fr: string, screenClass: string, register = 'neutral') =>
    ({ key, fr, register, screenClass }) as never;

  it('« Espace revendeur » PASSES as a label (reading-level exempt)', async () => {
    const data = await loadLintData();
    const report = lintCatalog([entry('nav.reseller_space', 'Espace revendeur', 'label', 'selling')], data);
    expect(report.violations).toEqual([]);
    expect(report.ok).toBe(true);
  });

  it('« Repère » PASSES as a label (the D18 collision instance — 1 word, 3 syllables)', async () => {
    const data = await loadLintData();
    const report = lintCatalog([entry('nav.landmark', 'Repère', 'label')], data);
    expect(report.violations).toEqual([]);
    expect(report.ok).toBe(true);
  });

  it('a 5+-word administrative sentence still FAILS the budget on a non-label class', async () => {
    const data = await loadLintData();
    const report = lintCatalog(
      [entry('bad.admin', 'Vérification administrative supplémentaire nécessaire immédiatement actuellement', 'status')],
      data,
    );
    expect(report.ok).toBe(false);
    expect(report.violations.some((v) => v.condition === 'reading_level')).toBe(true);
  });

  it('« séquestre » in a label still FAILS the banned-token check', async () => {
    const data = await loadLintData();
    const report = lintCatalog([entry('bad.label', 'Séquestre actif', 'label', 'money')], data);
    expect(report.ok).toBe(false);
    expect(report.violations.some((v) => v.condition === 'banned_register_token' && v.message.includes('séquestre'))).toBe(true);
  });

  it('a 4+-word over-budget string PASSES as a label but FAILS on a non-label class (isolates the label exemption)', async () => {
    const data = await loadLintData();
    // 4 words (min-words clause does NOT exempt it), avg ~4.5 syllables/word
    // (over every class budget) — only the D18 label exemption lets it pass.
    const fr = 'Coordonnées géolocalisées vérification communautaire';
    const asLabel = lintCatalog([entry('nav.geo', fr, 'label')], data);
    expect(asLabel.violations).toEqual([]);
    expect(asLabel.ok).toBe(true);
    const asStatus = lintCatalog([entry('status.geo', fr, 'status')], data);
    expect(asStatus.ok).toBe(false);
    expect(asStatus.violations.some((v) => v.condition === 'reading_level')).toBe(true);
  });

  it('sentences under four words are budget-exempt even OUTSIDE labels (D18 min-words clause)', async () => {
    const data = await loadLintData();
    // 2 words, avg syllables ~4 — would have failed every budget before D18.
    const report = lintCatalog([entry('status.done', 'Vérification terminée.', 'status')], data);
    expect(report.violations).toEqual([]);
    expect(report.ok).toBe(true);
  });
});

describe('copy-lint internals', () => {
  it('token matching respects word boundaries (« vite » does not match « invité »)', () => {
    expect(findToken('Vous êtes invité à la fête', ['vite'])).toBeUndefined();
    expect(findToken('Payez vite !', ['vite'])).toBe('vite');
  });

  it('token matching is case- and accent-faithful', () => {
    expect(findToken('VEUILLEZ patienter', ['veuillez'])).toBe('veuillez');
    expect(findToken('placé sous SÉQUESTRE', ['séquestre'])).toBe('séquestre');
  });

  it('sentence splitting and syllable heuristic behave sanely', () => {
    expect(splitSentences('Une phrase. Une autre !')).toEqual(['Une phrase', 'Une autre']);
    expect(estimateSyllables('paiement')).toBe(2);
    expect(estimateSyllables('sécurisée')).toBe(4);
    expect(estimateSyllables('F')).toBe(1);
  });

  it('condition (b) also scans moore/dioula variant texts, not only fr', async () => {
    const data = await loadLintData();
    const report = lintCatalog(
      [
        {
          key: 'selling.with_jargon_in_variant',
          fr: 'Regardez ces nouveaux pagnes',
          register: 'selling',
          screenClass: 'selling_surface',
          dioula: 'texte avec solde débiteur dedans',
        },
      ],
      data,
    );
    expect(report.ok).toBe(false);
    expect(report.violations.some((v) => v.condition === 'register_mismatch' && v.message.includes('(dioula)'))).toBe(
      true,
    );
  });

  it('catalog schema rejects an entry with an unknown register', () => {
    const bad = [{ key: 'x', fr: 'Texte', register: 'shouty', screenClass: 'general' }];
    expect(CatalogSchema.safeParse(bad).success).toBe(false);
  });

  it('catalog schema rejects duplicate keys', () => {
    const bad = [
      { key: 'dup', fr: 'Un', register: 'neutral', screenClass: 'general' },
      { key: 'dup', fr: 'Deux', register: 'neutral', screenClass: 'general' },
    ];
    expect(CatalogSchema.safeParse(bad).success).toBe(false);
  });
});

/**
 * AUDIT-B+1 F12 — THE LINT ENFORCED LENGTH AND TOKEN LISTS, NOT TONE.
 *
 * Measured by the audit: « séquestre » was killed, a 32-word administrative
 * sentence was killed, marketing hype in a money string was killed — but
 * « Dossier en cours d'instruction. » SURVIVED. Short, cold, bureaucratic:
 * exactly failure mode 5 (« Bureaucratic, cold, Parisian-administrative French
 * anywhere a user reads »), and every existing check waved it through.
 *
 * The fix is DATA, not code: administrative-PROCESS stems join the maintained
 * banned-register list.
 *
 * ── THE HALF THAT MATTERS AS MUCH: NOT BREAKING HONEST FRENCH ──────────────
 * This is the same trap that cost this project a session on the F2 vocabulary
 * gates — French administrative words are also ordinary French words. So every
 * candidate was measured against ALL 1691 shipped strings in the seven
 * catalogs of the three apps BEFORE being added, and two were REJECTED on
 * evidence rather than taste:
 *   · « dossier »      — 2 honest uses (Séra's breakglass case label).
 *   · « notification » — this product sends push notifications.
 * A gate that cries wolf on honest work teaches everyone to disable gates.
 */
describe('copy-lint — administrative register (AUDIT-B+1 F12)', () => {
  const entry = (key: string, fr: string, screenClass: string, register = 'neutral') =>
    ({ key, fr, register, screenClass }) as never;

  it('the audit’s exact escape « Dossier en cours d’instruction. » is now REFUSED', async () => {
    const data = await loadLintData();
    const report = lintCatalog([entry('bad.admin.instruction', 'Dossier en cours d’instruction.', 'status')], data);
    expect(report.ok, 'the sentence that defeated the lint still passes').toBe(false);
    expect(
      report.violations.some((v) => v.condition === 'banned_register_token' && v.message.includes('instruction')),
    ).toBe(true);
  });

  it.each([
    ['bad.admin.regularisation', 'Merci de faire la régularisation.'],
    ['bad.admin.cijoint', 'Voir le reçu ci-joint.'],
    ['bad.admin.envertude', 'Payé en vertu de nos règles.'],
    ['bad.admin.lecaseheant', 'Le cas échéant, on vous rappelle.'],
    ['bad.admin.acetteffet', 'À cet effet, envoyez la photo.'],
    ['bad.admin.requerant', 'Le requérant doit signer.'],
  ])('%s is refused as administrative register', async (key, fr) => {
    const data = await loadLintData();
    const report = lintCatalog([entry(key, fr, 'instruction')], data);
    expect(report.violations.some((v) => v.condition === 'banned_register_token'), fr).toBe(true);
  });

  /**
   * THE CONTROL, and the reason the list stops where it does. Each of these is
   * ordinary, warm, shippable French that a bureaucratic-word ban would have
   * broken. If one of these ever goes red, the list has overreached and the
   * offending token must come back out — not the copy.
   */
  it.each([
    ['ok.instructions_plural', 'Suivez les instructions du livreur.'],
    // ROUND-3 RETREAT — each of these was REFUSED by the first token list. A
    // verifier found them; they are warm, 6th-grade, and « pas de formalité »
    // is the promise this product MAKES to an informal-sector seller. The
    // tokens came out; the escape is caught by the phrase « cours
    // d'instruction » instead. If any of these ever reddens, the list has
    // overreached again and the token comes out — not the copy.
    ['ok.negation_formalite', 'Pas de formalité compliquée.'],
    ['ok.negation_formalites', 'Sans formalités : votre boutique est prête.'],
    ['ok.negation_procedures', 'Pas de procédures longues ici.'],
    ['ok.instruction_singular', 'Suivez l’instruction du livreur.'],
    ['ok.dossier_label', 'Dossier'],
    ['ok.notification', 'Vous recevrez une notification.'],
    ['ok.consigne', 'Voici la consigne : emballage neutre.'],
    ['ok.warm', 'Votre argent arrive sous 24 h.'],
  ])('%s stays LEGAL — honest French is never the target', async (key, fr) => {
    const data = await loadLintData();
    const report = lintCatalog([entry(key, fr, 'instruction')], data);
    expect(
      report.violations.filter((v) => v.condition === 'banned_register_token'),
      `« ${fr} » is honest French and the lint refused it — the token list overreached`,
    ).toEqual([]);
  });
});

/**
 * AUDIT-B+2 F-90 — THE BAN WAS ONE SPELLING OF THE WORD.
 *
 * §10.5 hard rule 2: « séquestre » / "escrow" MUST NOT appear in any
 * customer-facing string. The match is whole-word (`tokenPattern`), so the
 * plural « séquestres », the English « escrowed » and the plural contraction
 * « conformément aux » all PASSED while their base forms were refused —
 * measured by the audit, only the controls failed.
 *
 * The fix is DATA again: the inflections joined the list, each measured first
 * against all 2 946 strings of the seven catalogs of the three apps (zero
 * hits). The controls below are the other half: words that merely LOOK close
 * stay legal.
 */
describe('copy-lint — the banned words in every form (AUDIT-B+2 F-90)', () => {
  const entry = (key: string, fr: string) => ({ key, fr, register: 'neutral', screenClass: 'status' }) as never;

  it.each([
    ['bad.f90.sequestres', 'Les colis restent séquestres.'],
    ['bad.f90.sequestrer', 'On va séquestrer la somme.'],
    ['bad.f90.sequestre_participe', 'Votre argent est séquestré.'],
    ['bad.f90.sequestree', 'La somme est séquestrée.'],
    ['bad.f90.sequestres_participe', 'Les paiements sont séquestrés.'],
    ['bad.f90.sequestrees', 'Les sommes sont séquestrées.'],
    ['bad.f90.escrows', 'Two escrows are open.'],
    ['bad.f90.escrowed', 'Payment escrowed.'],
    ['bad.f90.escrowing', 'We are escrowing it.'],
    ['bad.f90.conforme_au', 'Conformément au règlement.'],
    ['bad.f90.conforme_aux', 'Conformément aux règles.'],
    ['bad.f90.majuscules', 'SÉQUESTRÉE'],
    ['bad.f90.sequestration', 'La séquestration des fonds.'],
    ['bad.f90.sequestrations', 'Plusieurs séquestrations ouvertes.'],
    ['bad.f90.sequestrent', 'Ils séquestrent la somme.'],
    ['bad.f90.sequestrant', 'En séquestrant la somme.'],
    ['bad.f90.sequestrait', 'Le partenaire séquestrait tout.'],
  ])('%s is refused', async (key, fr) => {
    const data = await loadLintData();
    const report = lintCatalog([entry(key, fr)], data);
    expect(
      report.violations.some((v) => v.condition === 'banned_register_token'),
      `« ${fr} » still passes — the ban is one spelling of the word again`,
    ).toBe(true);
  });

  it.each([
    ['ok.f90.conforme', 'Le produit est conforme à la photo.'],
    ['ok.f90.conformes', 'Les articles sont conformes.'],
    ['ok.f90.sequence', 'Une séquence de trois photos.'],
    ['ok.f90.warm', 'Votre argent arrive sous 24 h.'],
  ])('%s stays LEGAL — a near word is not the banned word', async (key, fr) => {
    const data = await loadLintData();
    const report = lintCatalog([entry(key, fr)], data);
    expect(report.violations.filter((v) => v.condition === 'banned_register_token'), fr).toEqual([]);
  });
});

/**
 * ACCENTS-INVISIBLES-1 — THE BAN WAS STILL ONE SPELLING: THE ACCENTED ONE.
 *
 * §10.5 hard rule 2 bans the WORD « séquestre », and §10.5's opening names
 * « Confirmation de la transaction en cours » as the administrative French an
 * agent left alone writes. The match compared accented text to accented
 * tokens, so a phone keyboard's « sequestre », a soft hyphen or a zero-width
 * space inside the word, and the canon's own bad example all PASSED.
 *
 * The fix: both sides are compared FOLDED — accents and invisible format
 * characters removed — so one list entry covers every way of typing it. The
 * four administrative phrases joined the list after being measured against
 * all 3 114 strings of the eight shipped catalogs (zero hits), as were the
 * folded forms of every existing token (zero new refusals).
 */
describe('copy-lint — the banned words without their accents or with invisible characters', () => {
  const entry = (key: string, fr: string, register = 'neutral') =>
    ({ key, fr, register, screenClass: 'status' }) as never;

  it.each([
    ['bad.plie.sans_accent', 'Votre argent est en sequestre chez le partenaire.'],
    ['bad.plie.majuscules', 'ARGENT EN SEQUESTRE'],
    ['bad.plie.participe', 'Les sommes sont sequestrees.'],
    ['bad.plie.trait_conditionnel', 'Argent en sé\u00ADquestre'],
    ['bad.plie.espace_zero', 'Argent en séq\u200Buestre'],
    ['bad.plie.liant_zero', 'Argent en seq\u200Duestre'],
    ['bad.plie.escrow_zero', 'Payment in es\u200Bcrow.'],
    ['bad.plie.prealablement', 'Payez prealablement la livraison.'],
    ['bad.plie.ulterieurement', 'Reessayez ulterieurement.'],
    ['bad.admin.canon', 'Confirmation de la transaction en cours'],
    ['bad.admin.traitement', 'Votre dossier est en cours de traitement.'],
    ['bad.admin.bien_vouloir', 'Merci de bien vouloir patienter.'],
    ['bad.admin.prions', 'Nous vous prions de patienter.'],
  ])('%s is refused', async (key, fr) => {
    const data = await loadLintData();
    const report = lintCatalog([entry(key, fr)], data);
    expect(
      report.violations.some((v) => v.condition === 'banned_register_token'),
      `« ${JSON.stringify(fr)} » still passes — the ban is one spelling of the word again`,
    ).toBe(true);
  });

  it('a marketing token without its accent is still refused in a money string', async () => {
    const data = await loadLintData();
    const report = lintCatalog([entry('bad.plie.marketing', 'Derniere chance pour payer.', 'money')], data);
    expect(report.violations.map((v) => v.condition)).toContain('register_mismatch');
  });

  it.each([
    ['ok.plie.consigne', 'Suivez la consigne du livreur.'],
    ['ok.plie.sequence', 'Une sequence de trois photos.'],
    ['ok.plie.en_cours', 'Votre commande est en cours de préparation.'],
    ['ok.plie.merci', 'Merci de patienter un instant.'],
    ['ok.plie.nous_vous', 'Nous vous appelons dès que le colis arrive.'],
    ['ok.plie.transaction_seule', 'Votre paiement est bien arrivé.'],
    ['ok.plie.invisible_ailleurs', 'Votre\u00AD argent arrive sous 24 h.'],
  ])('%s stays LEGAL — folding does not invent a banned word', async (key, fr) => {
    const data = await loadLintData();
    const report = lintCatalog([entry(key, fr)], data);
    expect(report.violations.filter((v) => v.condition === 'banned_register_token'), fr).toEqual([]);
  });
});

/**
 * GARDE-MOTS-2 — ONE WORD, EVERY WAY OF WRITING IT.
 *
 * The match is whole-word, so each list carries the inflections and near
 * forms of its words, and the common administrative, pressure, ledger and
 * greeting phrases. A Cyrillic or Greek letter drawn like a Latin one is read
 * as the Latin one, and the typographic apostrophe as the straight one. Every
 * addition was measured against all 3 316 strings of the eight shipped
 * catalogs first: zero new refusals. Two candidates stay out because shipped
 * copy uses them honestly (the last cases below).
 */
describe('copy-lint — look-alike letters, inflections and the common phrases', () => {
  const entry = (key: string, fr: string, register = 'neutral') =>
    ({ key, fr, register, screenClass: 'status' }) as never;

  it.each([
    ['bad.sosie.cyrillique', 'Votre argent est en sеquestre.'],
    ['bad.sosie.grec', 'Argent en sequestrε'],
    ['bad.sosie.escrow', 'Payment in еscrow.'],
    ['bad.admin.informons', 'Nous vous informons que votre demande a été prise en compte.'],
    ['bad.admin.requete', 'Votre requête est en attente.'],
    ['bad.admin.prie', 'Vous êtes prié de vous munir de votre code.'],
    ['bad.admin.delais', 'Toute réclamation doit être adressée dans les meilleurs délais.'],
    ['bad.admin.irrecevable', 'Contestation irrecevable.'],
    // An accented look-alike, a wide letter, and the rarer look-alikes.
    ['bad.sosie.grec_accent', 'Votre argent est en s\u03ADquestre.'],
    ['bad.sosie.cyrillique_accent', 'Argent en s\u0450questre.'],
    ['bad.sosie.large', 'Argent en \uFF53\u00E9questre.'],
    ['bad.sosie.palochka', 'Nous répondrons dans les meilleurs dé\u04CFais.'],
    ['bad.sosie.i_sans_point', 'Contestation \u0131rrecevable.'],
  ])('%s is refused (banned register)', async (key, fr) => {
    const data = await loadLintData();
    const report = lintCatalog([entry(key, fr)], data);
    expect(report.violations.map((v) => v.condition), fr).toContain('banned_register_token');
  });

  it.each([
    ['bad.money.promos', 'Promos : payez 5 000 FCFA.'],
    ['bad.money.aujourdhui', 'Payez aujourd’hui seulement !'],
    ['bad.money.aujourdhui_droit', "Payez aujourd'hui seulement !"],
    ['bad.money.urgence', 'Urgence : il n’en reste que 2.'],
    ['bad.money.exceptionnelle', 'Offre exceptionnelle sur votre paiement.'],
    ['bad.money.profite', 'Profite du prix maintenant.'],
    ['bad.money.pieces', 'Dernières pièces : payez 3 000 FCFA.'],
    ['bad.money.sosie', 'Prоfitez, payez.'],
    ['bad.money.sosie_accent', 'Pr\u03CCfitez, payez.'],
    ['bad.money.sosie_armenien', 'Pr\u0585fitez, payez.'],
    ['bad.money.apostrophe_ouvrante', 'Payez aujourd\u2018hui seulement !'],
    ['bad.money.accent_aigu', 'Payez aujourd\u00B4hui seulement !'],
  ])('%s is refused in a money string (urgency)', async (key, fr) => {
    const data = await loadLintData();
    const report = lintCatalog([entry(key, fr, 'money')], data);
    expect(report.violations.map((v) => v.condition), fr).toContain('register_mismatch');
  });

  it.each([
    ['bad.selling.creances', 'Vos créances sont à jour.'],
    ['bad.selling.grand_livre', 'Votre grand-livre est prêt.'],
    ['bad.selling.crediteur', 'Solde créditeur : 2 000 FCFA.'],
    ['bad.selling.debit_credit', 'Débit et crédit de la semaine.'],
  ])('%s is refused in a selling string (finance jargon)', async (key, fr) => {
    const data = await loadLintData();
    const report = lintCatalog([entry(key, fr, 'selling')], data);
    expect(report.violations.map((v) => v.condition), fr).toContain('register_mismatch');
  });

  it.each([
    ['bad.local.anitche', 'Anitché, vous avez payé 5 000 FCFA.'],
    ['bad.local.i_ni_tche', 'I ni tché ! Votre paiement est arrivé.'],
  ])('%s is refused in a money string (local language)', async (key, fr) => {
    const data = await loadLintData();
    const report = lintCatalog([entry(key, fr, 'money')], data);
    expect(report.violations.map((v) => v.condition), fr).toContain('local_language_in_money_or_instruction');
  });

  it.each([
    ['ok.mots2.promotion', '0 FCFA = promotion seule, sans argent engagé.', 'money'],
    ['ok.mots2.non_abouties', 'de courses non abouties', 'neutral'],
    ['ok.mots2.compte', 'Votre compte est prêt.', 'neutral'],
    ['ok.mots2.profit', 'Votre bénéfice arrive sous 24 h.', 'money'],
    ['ok.mots2.credit_seul', 'Rien n’est débité.', 'money'],
    ['ok.mots2.prix', 'Le prix est affiché en FCFA.', 'selling'],
    ['ok.mots2.urgence', 'En cas d’urgence, appelez le livreur.', 'money'],
  ])('%s stays LEGAL — shipped copy, or a near word', async (key, fr, register) => {
    const data = await loadLintData();
    const report = lintCatalog([entry(key, fr, register)], data);
    expect(report.violations.filter((v) => v.condition !== 'reading_level'), fr).toEqual([]);
  });
});
