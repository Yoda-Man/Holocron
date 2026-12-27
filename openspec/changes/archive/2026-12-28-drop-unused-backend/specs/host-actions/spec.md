## MODIFIED Requirements

### Requirement: Local only
Every request in `frontend/`, `backend/` and `main.js` MUST go to a relative `/api/...` path or the viewer's `apiBaseUrl`. No module SHALL call a cloud service or send telemetry.

#### Scenario: Release privacy scan
- **WHEN** the release workflow finds a `fetch(` to a URL that is not `/api/`, `http://localhost` or `file://` in `frontend/`, `backend/` or `main.js`
- **THEN** the release job fails with `FAIL: External URL detected`

## REMOVED Requirements

### Requirement: Ask agent
**Reason**: nothing loads the file that did this.
**Migration**: none.

### Requirement: Save view
**Reason**: nothing loads the file that did this.
**Migration**: none.

### Requirement: Recent and restored views
**Reason**: nothing loads the file that did this.
**Migration**: none.

### Requirement: Open in VS Code
**Reason**: nothing loads the file that did this.
**Migration**: none.

### Requirement: Audit log
**Reason**: nothing loads the file that did this.
**Migration**: none.
