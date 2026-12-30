## Why
A recheck before 0.6.8 found four faults:
- The README and manual told people to extract Holocron into a plugins subfolder. YodaMan never reads subfolders, and Holocron is built in.
- They described this repository's own viewer (settings drawer, themes, level of detail, shortcuts), not the screen YodaMan opens. The pictures were mock-ups.
- The release zip left out `main.js`, which its own `plugin.json` names as the entry.
- The unit tests failed on Windows, because a guard compared `\` paths with `/` paths.

## What Changes
- The README and manual describe the screen YodaMan opens, with real screenshots, and say this repository's viewer is a separate component.
- The release zip holds `main.js`, and a test checks that it holds the manifest's entry.
- The build guard compares paths the same way on every platform.
- Tests check that the documents' links and pictures resolve.

## Impact
- Specs: `build-and-release`
- Files: `README.md`, `USER_MANUAL.md`, `assets/screenshots/`, `scripts/package-release.sh`, `tests/unit/`
- No runtime code changes.
