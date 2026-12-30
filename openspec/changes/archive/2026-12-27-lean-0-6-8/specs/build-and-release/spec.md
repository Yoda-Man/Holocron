## MODIFIED Requirements

### Requirement: Static copies
The build SHALL copy `plugin.json` to `dist/plugin.json` unchanged, and SHALL copy `assets/icon.svg` and `assets/shaders/` (`node.frag`, `node.vert`) to `dist/assets/`. The screenshots MUST NOT be copied: the zip already holds them for the README.

#### Scenario: Shaders shipped
- **WHEN** the build runs
- **THEN** `dist/assets/shaders/node.frag` and `dist/assets/shaders/node.vert` exist

#### Scenario: Screenshots shipped once
- **WHEN** the build runs
- **THEN** `dist/assets/screenshots` does not exist

## ADDED Requirements

### Requirement: No unused runtime package
Every package in `dependencies` SHALL be imported by a file in `frontend/`, `backend/` or `main.js`.

#### Scenario: Unused package
- **WHEN** a package is added to `dependencies` that no shipped file imports
- **THEN** `npm run test:unit` fails
