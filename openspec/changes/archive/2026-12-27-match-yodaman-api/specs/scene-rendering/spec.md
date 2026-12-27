## MODIFIED Requirements

### Requirement: Frame rate guard
The viewer SHALL keep the last 30 frame times and every 60 frames log `[VR PERF] fps_rolling: <fps>`. When the rolling rate falls below 45 it SHALL enter low performance mode once: scale `lodNear`, `lodMid` and `lodFar` by 0.7 and set every edge opacity to 0.15, warning `[VR] Low perf mode (FPS: <fps>)`. When it stays below 45 for 3 seconds the viewer SHALL scale the three distances by 0.7 once more, and never again.

#### Scenario: Slow machine
- **WHEN** the rolling frame rate is 30
- **THEN** low performance mode turns on and stays on

### Requirement: Selection
A canvas click SHALL raycast the node mesh, select the nearest hit node, colour it cyan `0x22d3ee`, give the previously selected node its own colour back and notify `onSelect` listeners with `(nodeId, index)`. A click on empty space SHALL clear the selection and notify `(null, -1)`. A selecting click SHALL also emit `node-selected` with `source: 'click'`.

#### Scenario: Select by id
- **WHEN** `selectNodeById` is called with an id not in the scene
- **THEN** the selection is cleared

#### Scenario: Listener error
- **WHEN** a selection listener throws
- **THEN** the error is logged as `[VR] select listener error:` and other listeners still run
