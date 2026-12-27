## MODIFIED Requirements

### Requirement: Continuous integration
`ci.yml` SHALL run on every push and on pull requests to `main`. The `validate` job on Ubuntu with Node 24 SHALL install Emscripten, run `build:wasm`, `test:wasm`, `test:unit`, `test:unit:coverage`, `npm run build`, check `plugin.json` is valid JSON, require `dist/plugin.json` and `dist/main.js`, fail when the privacy scan finds an external URL, and upload `plugin-build`.

#### Scenario: Other platforms
- **WHEN** CI runs
- **THEN** `test-macos` and `test-windows` download the engine `validate` built and run `npm run test:unit`, and `benchmark` runs `bench:layout:json` after `validate`

#### Scenario: Audit is advisory
- **WHEN** `npm audit --audit-level=moderate` finds issues
- **THEN** the job continues

#### Scenario: Privacy finding
- **WHEN** a source file fetches an external URL
- **THEN** the privacy scan step exits non-zero

### Requirement: Workflow guard
`tests/unit/ciWorkflow.test.js` SHALL parse every workflow with `js-yaml` and SHALL check that `ci.yml` installs Emscripten, builds the module without hiding failures, runs the compiled engine and builds before the tests that need it.

#### Scenario: Engine never run
- **WHEN** `ci.yml` stops running `npm run test:wasm`
- **THEN** the unit test fails

#### Scenario: Job without the engine
- **WHEN** a job runs the unit tests without building or downloading the engine first
- **THEN** the unit test fails
