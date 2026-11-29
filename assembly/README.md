# E1 assembly — the fifteen steps, live

The Contract §2.3 walking skeleton over the three app repos' REAL service
code, consumed as pnpm git+path dependencies at the pinned mains recorded in
`package.json`, plus canon at the pinned release sha. The payment provider is
the certified sandbox mock — no real provider at E1.

## Bootstrap (order matters)

```sh
# 1. repo root — the file:-linked @platform/certification packs its dist
pnpm install && pnpm build
# 2. this directory
cd assembly
pnpm install --frozen-lockfile   # postinstall compiles the consumed app packages
pnpm build                        # assembly sources + the flag worker bundle
```

## The evidence commands

```sh
pnpm e1            # the fifteen steps live (+ §7.2 kill-switch demo) → chain-report.html
pnpm e1:negative   # validation_id dropped on live wiring — MUST exit 1
```

RETIRED (canon v3.30.0, founder-approved 2026-11-28): `pnpm conformance`, the
runner that certified each mock beside its live sibling at the July pins. It
ran nowhere and measured the stand-ins against shapes the apps no longer sent.
Its job is now done in each app repository, against the canon shapes: a test
builds each real message with the sender's own code and parses it, and a
negative adds one unknown field and must fail. `E1-EXIT.md` keeps the July
record as it was.

NOT RUNNABLE TODAY (found 2026-11-29, before this version and after it): the
three evidence commands above no longer install at their July pins. The July
app code takes one of its types from the certification package linked from
this branch, and that package moved on with the canon (the supply message
gained the product's name, photos and category at canon 2.0.0), so the
consumed apps stop compiling during `pnpm install`. At 3.30.0 the package
also needs two shapes the July canon does not have. Whether to retire these
commands as well, or freeze them on a matching pair of pins, is the founder's
to say; nothing here pretends they still run.

Mechanism notes: the app packages ship no `prepare` and use `workspace:*`
for intra-repo leaf deps — `.pnpmfile.cjs` pins those to the same repo+sha,
and `scripts/build-consumed.mjs` compiles each consumed package in the pnpm
store against `consumed-base-tsconfig.json` (byte-identical to all three
repos' `tsconfig.base.json` at the pinned shas — sha256-verified in the
review packet logs). Their committed DO worker bundles (boutik stock, shop
reservation) run under Miniflare/workerd, as do this harness's flag worker.
