#!/usr/bin/env bash
# WO-0 §B7 CI gates, run end-to-end with evidence. Every gate has a negative
# fixture and this script SHOWS each one failing once (output captured under
# _evidence/ when EVIDENCE_DIR is set, otherwise printed).
set -uo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
EVIDENCE_DIR="${EVIDENCE_DIR:-}"
FAILED=0

log() { printf '\n=== %s ===\n' "$1"; }
capture() {
  # capture <name> <expected: pass|fail|NUMBER> <command...>
  local name="$1" expected="$2"; shift 2
  local out rc
  out="$("$@" 2>&1)"; rc=$?
  if [ -n "$EVIDENCE_DIR" ]; then
    mkdir -p "$EVIDENCE_DIR"
    printf '$ %s\n%s\n(exit code: %d)\n' "$*" "$out" "$rc" > "$EVIDENCE_DIR/$name.txt"
  fi
  printf '%s\n(exit code: %d)\n' "$out" "$rc"
  if [ "$expected" = pass ] && [ $rc -ne 0 ]; then echo "GATE FAILED (expected pass): $name"; FAILED=1; fi
  # exit EXACTLY 1 (WO-2.8 item 8, echoing the app harnesses): a crashed or
  # misinvoked gate (exit 2+) must never pass for a working negative fixture.
  if [ "$expected" = fail ] && [ $rc -ne 1 ]; then echo "GATE FAILED (expected the negative fixture to fail with exit 1, got $rc): $name"; FAILED=1; fi
  # A NUMBER pins one exact code: « the check could not run » (exit 2) is a
  # different outcome from « the check ran and found something » (exit 1),
  # and the same expectation must never prove both.
  case "$expected" in
    ''|*[!0-9]*) ;;
    *) if [ $rc -ne "$expected" ]; then echo "GATE FAILED (expected exit $expected, got $rc): $name"; FAILED=1; fi ;;
  esac
}

cd "$ROOT"

log "gate: typecheck (incl. secret-separation type tests)"
capture typecheck pass pnpm typecheck

log "gate: unit + property + shape tests (reconciliation, shape-freeze, secrets, no-gated-shapes)"
capture tests pass pnpm test

log "gate: copy-lint — seed catalog (must pass)"
capture copy-lint-positive pass node packages/i18n/dist/cli.js packages/i18n/catalog/catalog.json

log "gate: copy-lint — NEGATIVE FIXTURE (must fail: « Veuillez patienter », « séquestre », all four conditions)"
capture copy-lint-negative fail node packages/i18n/dist/cli.js packages/i18n/fixtures/negative-catalog.json

# THE VERSION IS READ, NOT TYPED. It was hardcoded here as 2.4.0 and the v2.5.0
# bump missed it, exactly as that bump missed the lockfile and the docs manifest
# — three separate hand-maintained copies of one number, three separate CI
# failures. The root package.json is the one the export-maps gate already treats
# as authoritative, so this reads the same source and cannot drift from it.
CANON_VERSION="$(node -p "require('./package.json').version")"
log "canon version under test: $CANON_VERSION"

log "gate: drift-check — pristine consumer /docs copy (must pass)"
DRIFT_CONSUMER="$(mktemp -d)/docs"
mkdir -p "$DRIFT_CONSUMER"
cp docs/*.md "$DRIFT_CONSUMER/"
capture drift-check-positive pass node packages/contracts/dist/drift-check-cli.js "$DRIFT_CONSUMER" --manifest docs.manifest.json --pinned-version "$CANON_VERSION"

log "gate: drift-check — TAMPERED consumer doc (must fail)"
printf '\nrogue edit — a consumer repo drifted from canon\n' >> "$DRIFT_CONSUMER/Shop-Plus-Build-Spec.md"
capture drift-check-negative fail node packages/contracts/dist/drift-check-cli.js "$DRIFT_CONSUMER" --manifest docs.manifest.json --pinned-version "$CANON_VERSION"

log "gate: RN-safe root entries — scanner over each package's '.' graph (must pass)"
capture rn-safe-positive pass node scripts/scan-rn-safe-entry.mjs

log "gate: RN-safe root entries — NEGATIVE FIXTURE (planted node:fs import in hardlinked copy, must fail)"
capture rn-safe-negative fail bash scripts/show-rn-safe-negative.sh

log "gate: export maps — every subpath target exists, node-only tooling behind subpaths (must pass)"
capture export-maps pass node scripts/check-export-maps.mjs

log "gate: lockfile url-form — pnpm-lock.yaml carries zero SSH-form git URLs, cold-installable (must pass)"
capture lockfile-url-form-positive pass node scripts/check-lockfile-url-form.mjs

log "gate: lockfile url-form — NEGATIVE FIXTURE (a planted git@github.com: SSH URL must fail)"
capture lockfile-url-form-negative fail bash scripts/show-lockfile-url-form-negative.sh

log "gate: mint-path entropy — command_id mint paths draw from the OS CSPRNG, zero Math.random (must pass)"
capture mint-path-entropy-positive pass node scripts/check-mint-path-entropy.mjs

log "gate: mint-path entropy — NEGATIVE FIXTURE (a planted Math.random in a mint path must fail)"
capture mint-path-entropy-negative fail bash scripts/show-mint-path-entropy-negative.sh

log "gate: token-fidelity — built ui-tokens deep-equal docs/design/tokens.json, no ⏳ marker (must pass)"
capture token-fidelity-positive pass node scripts/check-token-fidelity.mjs

log "gate: token-fidelity — NEGATIVE FIXTURE (one designer value altered in a tmp copy must fail)"
capture token-fidelity-negative fail bash scripts/show-token-fidelity-negative.sh

log "gate: design-dimensions — 11 design-dimension tokens each equal their value AND warranted (doc-quote or computed) (must pass)"
capture design-dimensions-positive pass node scripts/check-design-dimensions.mjs

log "gate: design-dimensions — NEGATIVE FIXTURE (bad token value AND bad doc, both must be caught)"
capture design-dimensions-negative fail bash scripts/show-design-dimensions-negative.sh

log "gate: token-coverage — every ui-tokens export owned by exactly one gate (fidelity ∪ derived ∪ structural) (must pass)"
capture token-coverage-positive pass node scripts/check-token-coverage.mjs

log "gate: token-coverage — NEGATIVE FIXTURE (stray top-level export AND stray leaf, both must be caught)"
capture token-coverage-negative fail bash scripts/show-token-coverage-negative.sh

log "gate: icon-manifest — 26 icons match sha256, all currentColor, names == landmark.iconNames (must pass)"
capture icon-manifest pass node scripts/check-icon-manifest.mjs

log "gate: mock certification — the four reference adapters must certify 8/8 (§3, no partial passes)"
capture certification-positive pass node packages/certification/dist/run-self-certification.js

log "gate: mock certification — NEGATIVE FIXTURE (deficient mock, one behavior removed, must fail)"
capture certification-negative fail node packages/certification/dist/run-deficient-demo.js

log "gate: envelope conformance — NEGATIVE FIXTURE (missing correlation_id must fail)"
capture envelope-negative fail node packages/certification/dist/run-envelope-negative-demo.js

log "gate: 15-step chain runner — 15/15 with the nine-id chain + HTML dashboard seed (must pass)"
capture chain-positive pass node packages/certification/dist/run-chain.js --out "${EVIDENCE_DIR:-/tmp}/chain-report.html"

log "gate: 15-step chain runner — NEGATIVE FIXTURE (validation_id dropped, must fail)"
capture chain-negative fail node packages/certification/dist/run-broken-chain-demo.js

log "gate: order status — NEGATIVE FIXTURE (a sixth status string must refuse at parse)"
capture order-status-negative fail node scripts/show-order-status-negative.mjs

log "gate: supply projection — NEGATIVE FIXTURE (supplier identity/contact leak must refuse at parse)"
capture projection-negative fail node scripts/show-projection-negative.mjs

log "gate: delivery outcome — NEGATIVE FIXTURE (generic 'failed' must be unrepresentable — refuse at parse)"
capture delivery-outcome-negative fail node scripts/show-delivery-outcome-negative.mjs

log "gate: payment-leg status — NEGATIVE FIXTURE (a 'released' leg must refuse at parse)"
capture leg-status-negative fail node scripts/show-leg-status-negative.mjs

log "gate: fault class — NEGATIVE FIXTURE (a non-§5.6 faultClass must refuse at parse)"
capture fault-class-negative fail node scripts/show-fault-class-negative.mjs

log "gate: moderation decision — NEGATIVE FIXTURE (reasonless changes_requested + supplier actor + generic 'rejected' must refuse; valids parse)"
capture moderation-decision-negative fail node scripts/show-moderation-decision-negative.mjs

log "gate: payment operator — NEGATIVE FIXTURE (supplier + dispatcher + ops:moderation + empty-suffix authorizedBy must refuse; ops:payment:* issues)"
capture payment-operator-negative fail node scripts/show-payment-operator-negative.mjs

log "gate: trimmed strings — NEGATIVE FIXTURE (whitespace-only/untrimmed id/name/zone/category must refuse; a clean storefront parses)"
capture trimmed-string-negative fail node scripts/show-trimmed-string-negative.mjs

log "gate: reconciliation — NEGATIVE FIXTURE (independent-multiplication quote must not reconcile)"
capture reconciliation-negative fail node scripts/show-reconciliation-negative.mjs

log "gate: shape-freeze — NEGATIVE FIXTURE (tampered snapshot with kittingSealId on the Quote must fail)"
capture shape-freeze-negative fail node scripts/show-shape-freeze-negative.mjs

log "gate: secret-separation — NEGATIVE FIXTURE (substitution must not compile)"
capture secret-separation-negative fail node scripts/show-secret-separation-negative.mjs

# ── THE RETIRED NAMES (Ten Laws #10) ────────────────────────────────────────
# The same gate file, byte for byte, in every repository: the first step pins
# this copy to that file's sha256. The log lines here never spell the names:
# this script is one of the files the gate reads.
# This repository has no pattern-coverage gate. Each pattern of this file is
# proven load-bearing by the coverage gate of the four repositories that pin
# the same sha256, over the same fixtures.
log "gate: retired-names — this copy is the shared file, byte for byte (sha256 pinned, must pass)"
RETIRED_NAMES_SHA256=c9c69f7a12d5596e56372dda80a2916f88da612b509a765192b2561cda74e97f
capture retired-names-sha256 pass bash -c 'printf "%s  scripts/gates/retired-names.mjs\n" "$1" | sha256sum -c -' _ "$RETIRED_NAMES_SHA256"

log "gate: retired-names — every tracked file, the left-out paths printed (must pass)"
capture retired-names-positive pass node scripts/gates/retired-names.mjs

log "gate: retired-names — NEGATIVE FIXTURE (the retired names as words, a catalog line, identifiers, must fail)"
capture retired-names-negative fail node scripts/gates/retired-names.mjs gates/fixtures/negative/retired-names

# Each file alone. The escaped spaces, the escape before the first word, an
# escaped line break between the words (\n, and \r\n), the HTML entity, the
# lowercase form, and a label or a template wrapped over two lines each have a
# file of their own, so each one is refused on its own merits.
for fx in retired-words.ts catalog.retired-line.json catalog.escaped-spaces.json catalog.escaped-lead.json catalog.escaped-linebreak.json catalog.escaped-crlf.json retired-markup.html retired-lowercase.ts retired-identifier.ts retired-wrapped-label.tsx retired-template.ts catalog.escaped-tab.json catalog.escaped-unicode-linebreak.json retired-concat.ts retired-jsx-space.tsx retired-tag.html retired-entity-decimal.html retired-entity-hex.html; do
  log "gate: retired-names — NEGATIVE FIXTURE ALONE ($fx, must fail)"
  capture "retired-names-negative-$fx" fail node scripts/gates/retired-names.mjs "gates/fixtures/negative/retired-names/$fx"
done

log "gate: retired-names — POSITIVE FIXTURE (ordinary French, the canon name with a possessive, must pass)"
capture retired-names-legal pass node scripts/gates/retired-names.mjs gates/fixtures/retired-names-legal

# The no-argument run reads every tracked file except the left-out paths, and
# no fixture run reads that list. This builds a throwaway git repository with
# the gate and one clean tracked file, plants the retired name in ONE tracked
# file at a time, and requires a refusal outside the list and a pass inside
# it, so both edges of the list are pinned.
SCOPE_TMP="$(mktemp -d)"
cleanup_scope() { rm -rf "$SCOPE_TMP"; }
trap cleanup_scope EXIT
SCOPE_LINE="$(printf 'Ouvrir Mo%s Shop' n)"
probe_scope() {
  # probe_scope <pass|fail> <the one tracked path that carries the name>
  local expected="$1" rel="$2" repo="$SCOPE_TMP/repo"
  rm -rf "$repo"; mkdir -p "$repo/scripts/gates" "$repo/$(dirname "$rel")"
  cp scripts/gates/retired-names.mjs "$repo/scripts/gates/retired-names.mjs"
  printf 'clean\n' > "$repo/clean.txt"
  printf '%s\n' "$SCOPE_LINE" > "$repo/$rel"
  git -C "$repo" init -q && git -C "$repo" add -A
  log "gate: retired-names — the name planted in $rel only, in a throwaway repository (must $expected)"
  capture "retired-names-scope-$(printf '%s' "$rel" | tr '/.' '__')" "$expected" bash -c 'cd "$1" && node scripts/gates/retired-names.mjs' _ "$repo"
}
for rel in apps/x.ts services/x.ts packages/x.ts scripts/x.sh README.md docs/runbooks/x.md; do probe_scope fail "$rel"; done
for rel in design-reference/x.jsx docs/Sera-Build-Spec.md; do probe_scope pass "$rel"; done
cleanup_scope
trap - EXIT

# ── STAGING ISOLATION (the E0 deferral, the assembly's own config) ──────────
# `assembly/` is a standalone workspace, so the root install never builds it.
# It runs here, both ways, so it can never again sit unrunnable unnoticed.
log "gate: staging-isolation — the assembly workspace installed (frozen) and built"
capture staging-isolation-build pass bash -c 'pnpm -C assembly install --frozen-lockfile && pnpm -C assembly build'
log "gate: staging-isolation — the committed default and staging profiles (must pass)"
capture staging-isolation-positive pass node assembly/scripts/gates/staging-isolation.mjs
log "gate: staging-isolation — NEGATIVE FIXTURE (a shared flag namespace and a prefix collision, must fail)"
capture staging-isolation-negative fail node assembly/scripts/gates/staging-isolation.mjs assembly/gates-fixtures/negative-staging-config

# LIBRARY WARNINGS (founder's card 2026-12-03, « What runs on the servers ») —
# the shared packages' own libraries carry no published security warning. It
# asks the registry live, and fails closed when no report comes back.
LW=gates/fixtures/library-warnings
log "gate: library warnings — the shared packages' libraries, asked live (must pass)"
capture library-warnings-positive pass node scripts/gates/library-warnings.mjs --scope . --scope packages/
log "gate: library warnings — NEGATIVE, live: a workspace holding a release with published warnings (must fail)"
capture library-warnings-negative-live fail node scripts/gates/library-warnings.mjs --dir "$LW/atelier" --scope .
log "gate: library warnings — NEGATIVE, live: only a lowest-level warning, with the machine set to ask for serious ones only (must fail)"
capture library-warnings-negative-live-low fail env npm_config_audit_level=critical node scripts/gates/library-warnings.mjs --dir "$LW/atelier-faible" --scope .
log "gate: library warnings — NEGATIVE, saved reports: a warning under a package, under the root (must fail)"
capture library-warnings-negative-package fail node scripts/gates/library-warnings.mjs --report "$LW/dans-le-perimetre.json" --scope . --scope packages/
capture library-warnings-negative-root fail node scripts/gates/library-warnings.mjs --report "$LW/racine.json" --scope . --scope packages/
log "gate: library warnings — NEGATIVE: a warning that names no path is counted, never set aside (must fail)"
capture library-warnings-negative-no-path fail node scripts/gates/library-warnings.mjs --report "$LW/sans-chemin.json" --scope . --scope packages/
log "gate: library warnings — NEGATIVE: no report, or an answer that is not a report, is a red, never « nothing found » (must exit 2: the check could not run)"
capture library-warnings-negative-no-report 2 node scripts/gates/library-warnings.mjs --report "$LW/pas-un-rapport.json" --scope . --scope packages/
capture library-warnings-negative-list-report 2 node scripts/gates/library-warnings.mjs --report "$LW/rapport-liste.json" --scope . --scope packages/
capture library-warnings-negative-missing-report 2 node scripts/gates/library-warnings.mjs --report "$LW/absent.json" --scope . --scope packages/
log "gate: library warnings — CONTROL: a warning only under an app's build tools is out of scope (must pass)"
capture library-warnings-out-of-scope pass node scripts/gates/library-warnings.mjs --report "$LW/hors-perimetre.json" --scope . --scope packages/

if [ $FAILED -ne 0 ]; then
  echo ""
  echo "ONE OR MORE GATES DID NOT BEHAVE AS REQUIRED"
  exit 1
fi
echo ""
echo "ALL GATES GREEN (positive suites pass; every negative fixture demonstrably fails)"
