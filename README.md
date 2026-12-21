# Awesome Haskell

A curated, tested route into practical Haskell applications.

> Independent learning resource; not an official project of the maintainers.

## Who this is for

Developers who want a small path from expressions and types to a tested Cabal project.

## Decision notes

- Strong static types make invalid states easier to exclude.
- Pure functions support focused tests and equational reasoning.
- GHCi and Cabal provide fast feedback and reproducible project builds.

## Practical exercise

Model a small invoice calculator with algebraic data types. Keep calculation pure, parse input at the boundary, add example and property tests, then package the program with Cabal.

### Review checklist

- [ ] Validate inputs at the transport boundary.
- [ ] Cover intentional error responses with tests.
- [ ] Keep framework state out of the domain layer without a reason.
- [ ] Document shutdown, timeouts, logging, and sensitive-data handling.
- [ ] Model expected payloads and middleware in performance checks.

## Curated official resources

| Resource | Link |
|---|---|
| Haskell get started | [Open](https://www.haskell.org/get-started/) |
| Haskell downloads | [Open](https://www.haskell.org/downloads/) |
| Cabal overview | [Open](https://www.haskell.org/cabal/) |
| GHC user guide | [Open](https://ghc.gitlab.haskell.org/ghc/doc/users_guide/) |

The same entries appear in [resources.json](resources.json) with review notes and dates.

## Verify the directory

Requires Node.js 20 or newer; no packages or network access are needed.

```bash
npm test
```

## Limitations

- The language report is a reference, not a beginner tutorial.
- Lazy evaluation can surprise memory usage until data flow is understood.
- Library selection and GHC compatibility still require project-specific review.
- Upstream links can move between review cycles.
- Inclusion reflects practical usefulness and official provenance, not sponsorship.

## Contributing and security

See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## License

MIT © 2026 Jen Johns John. See [LICENSE](LICENSE).
