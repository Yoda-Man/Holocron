## Why
CI failed on macOS and Windows on every push. The compiled layout engine is not tracked in Git, and only the Ubuntu job builds it, so the tests that load it could not run anywhere else.

## What Changes
- The macOS and Windows jobs wait for `validate` and download the engine it built.
- The workflow guard fails when a job runs the unit tests without the engine.

## Capabilities
### New Capabilities
None.
### Modified Capabilities
- `build-and-release`

## Impact
`.github/workflows/ci.yml` and `tests/unit/ciWorkflow.test.js`. Nothing in the release zip changes.
