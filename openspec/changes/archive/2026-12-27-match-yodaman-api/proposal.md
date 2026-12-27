## Why
Reading every requirement against the code found places where the viewer did not do what the spec says, and places where the spec or the manual was wrong. YodaMan answers `{ commits }` and `{ files }`, but the viewer expected plain lists, so time travel and the Git heatmap were always empty.

## What Changes
- Time travel, the heatmap and change counts read YodaMan's real answers.
- Unknown change counts stay unknown, a selected node gets its own colour back, and a filtered node stays hidden when the camera moves.
- Voice stops for good when the microphone is refused.
- The launch card keeps its warning about an empty graph, and `--json` benchmarks print only JSON.
- Remove the worker's `abort` message, which nothing sent and which could not work, and the VR comfort switch, which nothing read.
- The README and manual no longer promise keys, links and defaults that do not exist, and say that some browsers process voice online.

## Capabilities
### New Capabilities
None.
### Modified Capabilities
- `views-and-overlays`, `scene-rendering`, `layout-engine`, `host-actions`, `plugin-integration`, `vr-and-voice-input`

## Impact
`frontend/`, `backend/graphProcessor.js`, `scripts/bench-layout.js`, `README.md`, `USER_MANUAL.md`, `dist/`.
