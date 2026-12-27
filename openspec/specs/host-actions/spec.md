# Host Actions Specification

## Purpose
Host actions are the buttons `frontend/InfoPanel.jsx` offers for a selected node. The panel shows the node's facts and calls the host's callbacks; the plugin itself does not run the actions. All requests go to YodaMan on the local host.

## Requirements

### Requirement: Info panel
`InfoPanel` SHALL render nothing without a node. With a node it SHALL show the path, shortened to its first two and last two segments with `…` when longer than 48 characters, plus lines of code, incoming and outgoing dependencies, last changed and test coverage, using a dash for unknown values. It SHALL offer Ask Agent, Find Related, Open in VS Code, Pin Panel and close buttons.

#### Scenario: Long path
- **WHEN** the path is `very/long/path/to/a/deeply/nested/folder/structure/file.dart`
- **THEN** the panel shows `very/long/…/structure/file.dart`

#### Scenario: Agent thinking
- **WHEN** `loading` is true
- **THEN** the Ask Agent button is disabled, pulses and reads `⏳ Thinking…`

### Requirement: Relative time
`formatLastChanged` SHALL return `Unknown` for a missing or invalid time, `Just now` under an hour, `<n>h ago` under a day, `<n>d ago` under a week, `<n>w ago` under 30 days, and the local date otherwise. `formatCoverage` SHALL turn a 0 to 1 fraction into a rounded percentage.

#### Scenario: Three days ago
- **WHEN** the time is 3 days before now
- **THEN** the result is `3d ago`

### Requirement: Local only
Every request in `frontend/`, `backend/` and `main.js` MUST go to a relative `/api/...` path or the viewer's `apiBaseUrl`. No module SHALL call a cloud service or send telemetry.

#### Scenario: Release privacy scan
- **WHEN** the release workflow finds a `fetch(` to a URL that is not `/api/`, `http://localhost` or `file://` in `frontend/`, `backend/` or `main.js`
- **THEN** the release job fails with `FAIL: External URL detected`
