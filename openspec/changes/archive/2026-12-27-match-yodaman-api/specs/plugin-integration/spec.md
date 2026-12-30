## MODIFIED Requirements

### Requirement: Settings drawer
`SettingsPanel` SHALL load each key of `DEFAULTS` (`lodNear` 5, `lodMid` 15, `lodFar` 30, `maxNodes` 3000, `voiceEnabled` true, `theme` `auto`) from `api.config.get('graphify-vr-explorer.<key>')` when opened. Save SHALL write every key with `api.config.set`, call `onSave` and close. Reset Defaults SHALL write and pass the defaults.

#### Scenario: Ranges
- **WHEN** a threshold is typed as 500
- **THEN** it is clamped to 100, and `maxNodes` moves from 500 to 10000 in steps of 100

#### Scenario: Config errors
- **WHEN** `api.config.get` throws for a key
- **THEN** that key keeps its default

### Requirement: Launch card
`UIPanel` SHALL render a `Launch VR Explorer` button. On click it SHALL check `api.graphify.status()` when present, then open modal `constellation-vr-modal` with component `./frontend/VRViewer.js`, full screen and closable. It SHALL show `Launching…` and disable the button while working.

#### Scenario: Graphify empty
- **WHEN** the status call does not return `ok: true`
- **THEN** an info message says the constellation will be empty and suggests Sync Repository, and it is still shown after the viewer opens

#### Scenario: Launch fails
- **WHEN** opening the modal throws
- **THEN** an error message starts `Failed to launch VR Explorer:` and mentions WebGL and port 3090
