## MODIFIED Requirements

### Requirement: Version moves together
The version in `package.json` and `plugin.json` MUST be the same, and SHALL be 0.6.8 today. The built `dist/plugin.json` SHALL be produced from `plugin.json` by the build, so it carries the same version.

#### Scenario: Release version
- **WHEN** `npm run build` packages the plugin
- **THEN** the zip is named `holocron-vr-<package.json version>.zip`
