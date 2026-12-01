# Changelog

All notable changes to FB Components will be documented in this file.

The project follows Semantic Versioning.

---

## [0.1.8] - 2026-12-01

### Documentation

- Refreshed the FB Components product identity and npm package description.
- Migrated official documentation and package metadata links to `farzadbagheri.com`.
- Improved README positioning, developer onboarding and documentation discovery.
- Highlighted AI interfaces, SaaS components, dashboards, motion and data visualization.
- Improved visibility of the FB Components web platform's MCP integration.
- Updated release documentation to reflect the current validation pipeline.

### Fixed

- Corrected the missing About navigation target in `LivingWorldLanding`.
- Updated `LivingWorldLanding` default demonstration statistics to reflect 23 public components and React 18/19 support.
- Corrected TypeScript typing in navigation tests.

### Security

- Upgraded tsup to 9.0.0 and resolved esbuild to 0.28.2.
- Updated Vitest and its V8 coverage provider to 4.1.12.
- Updated Vite to 8.4.0, rimraf to 6.1.4 and affected transitive development dependencies.
- Resolved all vulnerabilities reported by the production and full npm audits during release preparation.

### Testing and Quality

- Expanded the automated test suite from 313 to 317 tests across 24 test files.
- Included all 23 public component implementation files in coverage measurement.
- Achieved 100% statement, branch, function and line coverage for `LivingWorldLanding`.
- Improved jsdom accessibility checks by disabling only the unsupported color-contrast rule; real-browser contrast validation remains separate.
- Added independent fresh consumer installation tests for React 18 and React 19.
- Verified all 23 public root exports and all nine category entry points in ESM and CommonJS.
- Validated root and category CSS resolution and strict TypeScript consumer compilation.
- Preserved package-size limits and existing public component import paths.

### Compatibility

- React 18 and React 19 (fresh consumer checks with React 18.3.1 and 19.3.1).
- TypeScript declarations, ESM and CommonJS builds.
- Existing component and CSS import paths preserved.

### Release Validation

Local release preparation baseline measured on December 1, 2026:

| Metric | Result |
| --- | ---: |
| Passing tests | 317 |
| Passing test files | 24 |
| Statement coverage | 98.60% |
| Branch coverage | 98.90% |
| Function coverage | 100% |
| Line coverage | 98.60% |
| Packed package size | Approximately 50 kB |
| Production npm audit | 0 reported vulnerabilities |
| Full npm audit | 0 reported vulnerabilities |

The complete local release validation pipeline passed. Package size and audit findings are snapshots from release preparation.

---

## 0.1.7

### Changed

- Removed the hardcoded current-release version from the README.
- Kept npm package/version information driven by the npm badge and package metadata.
- Documentation maintenance release.


## 0.1.6

### Added

- `LivingWorldLanding`
- 23 public React components

### Improved

- Fresh-install validation now verifies landing exports and `landing.css`
- Reduced published package size by removing generated sourcemaps

## [0.1.5] - 2026-09-19

### Added

- Added `WHY-FB-COMPONENTS.md` with project positioning, package philosophy, architecture principles, and adoption guidance.
- Added `SHOWCASE.md` documenting the live component showcase and interactive documentation experience.
- Added `ROADMAP.md` describing the public direction of FB Components and planned component, documentation, accessibility, and developer-experience improvements.
- Added `SUPPORT.md` with clear guidance for bug reports, feature requests, security issues, documentation questions, and community support.
- Added clearer contribution paths for new component proposals, documentation improvements, accessibility work, testing, and developer-experience enhancements.
- Added live showcase, roadmap, support, examples, API documentation, and contribution links to the main project documentation.

### Changed

- Reworked the README for stronger npm and GitHub adoption with clearer positioning, installation guidance, category imports, framework compatibility, popular component examples, live showcase links, documentation discovery, and contribution calls to action.
- Improved npm-facing documentation links so repository-only resources resolve correctly when viewed from the npm package page.
- Improved package discoverability for React 18, React 19, TypeScript, Vite, Next.js, AI interfaces, motion, dashboards, data visualization, SaaS, and modern product UI.
- Improved repository contributor onboarding with clearer issue categories and contribution opportunities.
- Hardened the npm publishing workflow by replacing separate typecheck and build steps with the complete `npm run release:check` validation pipeline.
- Publishing now validates tests, builds, declarations, package size, packed-package behavior, and fresh consumer installation before npm publication.
- Improved release consistency by using the same validation pipeline locally and in the trusted GitHub Actions publishing workflow.

### Quality

- 23 test files passing.
- 307 tests passing.
- 100% function coverage across the measured public component set.
- TypeScript typecheck passing.
- ESM build passing.
- CommonJS build passing.
- TypeScript declaration generation passing.
- Package-size guard passing.
- Fresh React 19 consumer installation verification passing.
- All 22 root component exports verified.
- Category exports and CSS entry points verified from the packed package.

### Package Validation

Package validation remains within the configured limits:

| Metric | Current | Limit |
|---|---:|---:|
| Packed size | 84.3 kB | 100 kB |
| Unpacked size | 532.3 kB | 600 kB |
| Files | 121 | 150 |

---

## [0.1.4] - 2026-09-17

### Added

- Added comprehensive `COMPONENTS.md` API documentation for all 22 public components.
- Added `EXAMPLES.md` with practical React, TypeScript, Vite, Next.js, accessibility, AI UI, dashboard, motion, hero, and landing-page examples.
- Added `DEVELOPMENT.md` covering repository structure, testing, coverage, release validation, package architecture, and contributor workflows.
- Added structured GitHub bug report and feature request templates.
- Added a GitHub pull request template with validation, accessibility, API-impact, documentation, and package checks.
- Added `.gitattributes` to normalize repository text files and define binary file handling.
- Added `./package.json` to the public package export map.
- Added `COMPONENTS.md` and `EXAMPLES.md` to the published npm package.

### Changed

- Expanded automated test coverage across all 22 public components.
- Increased the public test suite to 307 passing tests.
- Improved meaningful branch coverage without adding brittle implementation-only tests.
- Reworked the README with installation guidance, category imports, CSS strategy, TypeScript usage, accessibility guidance, compatibility details, testing information, and developer documentation links.
- Improved npm package description and author metadata.
- Expanded npm keywords for React, TypeScript, component libraries, AI UI, motion, dashboards, data visualization, SaaS, accessibility, Vite, and Next.js discoverability.
- Improved GitHub repository About metadata and repository topics.
- Added a custom GitHub social preview.
- Improved GitHub contributor experience and repository presentation.
- Standardized documentation around category-specific imports and CSS entry points.

### Quality

- 23 test files passing.
- 307 tests passing.
- 100% function coverage across the measured public component set.
- Full TypeScript typecheck passing.
- ESM build passing.
- CommonJS build passing.
- TypeScript declaration generation passing.
- Package-size guard passing.
- Fresh consumer installation verification passing.
- All 22 root component exports verified from the packed package.

### Package Validation

Current package validation remains within the configured limits:

| Metric | Current | Limit |
|---|---:|---:|
| Packed size | 83.7 kB | 100 kB |
| Unpacked size | 533.9 kB | 600 kB |
| Files | 121 | 150 |

---

## [0.1.1] - 2026-09-08

### Changed

- Added trusted npm publishing with GitHub Actions.
- Added npm provenance-ready release workflow.
- Improved package README and documentation.
- Added release automation foundation.

---

## [0.1.0] - 2026-09-08

### Added

- First public release of FB Components.
- 22 free React components.
- TypeScript declarations.
- ESM and CommonJS builds.
- Root and category-based exports.
- Category-specific CSS entry points.
- React 18 and React 19 support.
- Tree-shaking-friendly JavaScript structure.
- MIT license.