## Why
The project is being frozen at 0.6.8, so it must hold no dead weight. `webxr-polyfill` was never imported. `playwright` duplicates `@playwright/test`. `store.json` described version 0.5.1 with pictures that do not exist. The screenshots shipped twice in every zip.

## What Changes
- Version 0.6.8, the same as YodaMan. All packages at their latest release, with no known advisories.
- Drop `webxr-polyfill`, `playwright`, `store.json`, `.vscode/`, tracked test output and `.DS_Store` files.
- The build copies the icon and shaders to `dist/assets/`, not the screenshots.

## Capabilities
### Modified Capabilities
- `plugin-integration`: version 0.6.8.
- `build-and-release`: static copies leave the screenshots out; every runtime dependency is imported.

## Impact
The zip is about half its size. The plugin behaves the same.
