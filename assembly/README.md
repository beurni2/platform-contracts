# E1 assembly — the July record

This folder keeps the record of the E1 walking skeleton as it ran in July,
and one gate that still runs.

- `E1-EXIT.md` — the Contract E1 exit record: the fifteen steps run live over
  the three app repos' real service code at the mains pinned then, with the
  certified sandbox payment mock. Kept as it was.
- `chain-report.html` — the report that July run wrote. Kept as it was.
- `E2-SCENARIOS.md` and `runbooks/` — the E2 failure scenarios as that harness
  ran them, and the runbook for each alarm. Kept as they were.
- `src/env-profile.ts`, `config/`, `scripts/gates/staging-isolation.mjs` and
  `gates-fixtures/` — the staging-isolation gate: the default and staging
  profiles never share a flag namespace or a storage prefix.

The records name commands that no longer exist here (see Retired below).

## The staging-isolation gate

```sh
pnpm install --frozen-lockfile
pnpm build
pnpm gate:staging            # the committed profiles — must exit 0
pnpm gate:staging:negative   # a planted collision — must exit 1
```

`tsconfig.json` extends `consumed-base-tsconfig.json`, a copy of the app
repos' shared TypeScript base as it was in July.

## Retired

- `pnpm conformance` (canon v3.30.0, founder-approved 2026-11-28): the runner
  that certified each mock beside its live sibling at the July pins. It ran
  nowhere and measured the stand-ins against shapes the apps no longer sent.
  Its job is now done in each app repository, against the canon shapes: a test
  builds each real message with the sender's own code and parses it, and a
  negative adds one unknown field and must fail.
- `pnpm e1`, `pnpm e1:negative`, `pnpm e2:scenarios` (founder-approved
  2026-11-29, « Retire them, keep the July record »): the July evidence
  commands. They no longer installed at their July pins. The July app code
  takes one of its types from the certification package in this repository,
  and that package moved on with the canon (canon 2.0.0, then 3.30.0), so the
  consumed apps stopped compiling during `pnpm install`. The commands, the live
  world they wired (the app packages at the July pins under Miniflare, and the
  flag worker), and the install step that compiled those packages are removed.
  Their job is done in each app repository today, on the apps' real services:
  each app drives its own Workers, Boutik+ checks pickup and return codes on
  Séra's real service, and Shop+ runs the four money and custody crossings on
  Séra's and Boutik+'s real services.
