## MODIFIED Requirements

### Requirement: Release zip
`npm run build` SHALL run `vite build` and then `scripts/package-release.sh`, which zips `dist`, `main.js`, `plugin.json`, `assets`, `frontend`, `backend`, `README.md` and `USER_MANUAL.md`, without `.DS_Store` files, into `holocron-vr-<version>.zip` at the repository root, replacing any old zip.

#### Scenario: Entry included
- **WHEN** the zip is unpacked
- **THEN** the file `plugin.json` names as `entry` is at its root

#### Scenario: Core checkout beside it
- **WHEN** `../core/website` exists
- **THEN** the zip is also copied to `../core/website/downloads/holocron-vr-<version>.zip`

#### Scenario: Standalone checkout
- **WHEN** `../core/website` does not exist
- **THEN** the script prints `No core checkout beside this one; skipped the website copy.` and still succeeds

### Requirement: Documented counts
A unit test SHALL fail when a count stated in `README.md` or `USER_MANUAL.md` differs from the repository. The counts are unit, integration, privacy and total tests, the WASM suite size, SIMD intrinsic calls and voice command patterns.

#### Scenario: Stale README count
- **WHEN** the README states a unit test count the suite does not have
- **THEN** the count guard fails naming the label and both numbers

## ADDED Requirements

### Requirement: Documents describe what users see
`README.md` and `USER_MANUAL.md` SHALL describe the Holocron screen YodaMan opens, using real screenshots of it, and SHALL say that Holocron comes with YodaMan and that the viewer in `frontend/` is a separate one YodaMan does not open. A unit test SHALL fail when a relative link, section link or picture in either file does not resolve.

#### Scenario: Broken section link
- **WHEN** the manual links to a section that does not exist
- **THEN** `npm run test:unit` fails naming the link
