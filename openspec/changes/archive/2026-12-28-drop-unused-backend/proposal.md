## Why
Seven backend files were built and shipped, but nothing loads them. Their requests do not match YodaMan's API, and one of them could have put file contents, `.env` included, into a prompt if it were ever connected. The README and manual promised what they would do.

## What Changes
- Remove `agentClient`, `agentContextProvider`, `auditLogger`, `layoutStore`, `perfLogger`, `viewStore` and `vscodeClient`, and two test files that tested only their own mock of the audit log.
- The README and manual no longer promise saved views, an audit log, a layout cache, a debug overlay or opening files.
- The backend coverage floor rises to what the remaining code has.

## Capabilities
### New Capabilities
None.
### Modified Capabilities
- `host-actions`, `layout-engine`, `build-and-release`

## Impact
`backend/`, `vite.config.js`, `jest.config.js`, `tests/`, `README.md`, `USER_MANUAL.md`, `dist/`. The viewer behaves the same. Everything removed stays in Git history.
