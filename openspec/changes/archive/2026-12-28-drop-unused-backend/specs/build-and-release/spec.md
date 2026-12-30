## MODIFIED Requirements

### Requirement: Unit tests
`npm run test:unit` SHALL run Jest with ES modules in a Node environment on `tests/unit/**/*.test.js` and `*.test.mjs`. `npm run test:unit:coverage` SHALL measure `backend/**` and fail below 90% branches, or 95% functions, lines or statements. A unit test SHALL import the module it checks and MUST NOT redeclare a function or constant of a module under `frontend/` or `backend/`.

#### Scenario: Coverage gate
- **WHEN** backend line coverage falls to 90%
- **THEN** `npm run test:unit:coverage` fails

#### Scenario: Copied logic
- **WHEN** a test file declares its own `parseCommand`
- **THEN** the guard test fails naming the file

### Requirement: Build entries
The entries SHALL be `main.js`, `frontend/UIPanel.jsx`, `frontend/VRViewer.js`, `frontend/VRController.js`, `frontend/voiceCommands.js`, `frontend/InfoPanel.jsx`, `frontend/SettingsPanel.jsx` and `backend/graphProcessor.js`. `frontend/layoutWorker.js` and `frontend/bindLayoutEngine.js` SHALL ship as source.

#### Scenario: Every module reached
- **WHEN** a module under `frontend/` or `backend/` is neither reached from a build entry nor shipped as source
- **THEN** a unit test fails naming it

### Requirement: Integration and privacy tests
`npm run test:int` SHALL run Playwright with `tests/integration/playwright.config.js`, covering `graphify.test.js`, `lifecycle.test.js`, `wasm.test.js` and every test in `tests/privacy/`. `test:int:headed` SHALL set `HEADFUL=1` and `test:int:debug` SHALL set `PWDEBUG=1`.

#### Scenario: Privacy suite
- **WHEN** `npm run test:int` runs
- **THEN** the network isolation tests in `tests/privacy/` run too

### Requirement: Documented counts
A unit test SHALL fail when a count stated in `README.md` or `USER_MANUAL.md` differs from the repository. The counts are unit, integration, privacy and total tests, the WASM suite size, SIMD intrinsic calls, voice command patterns and manual lines.

#### Scenario: Stale README count
- **WHEN** the README states a unit test count the suite does not have
- **THEN** the count guard fails naming the label and both numbers
