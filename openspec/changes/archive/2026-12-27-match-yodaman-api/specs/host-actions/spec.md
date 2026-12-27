## MODIFIED Requirements

### Requirement: Recent and restored views
`loadRecentViews` SHALL GET `/api/agent/tasks`, keep tasks whose title starts with `[VR View]` and that carry a camera position, sort them newest first and cache them for 30 seconds. `restoreView` SHALL apply the saved camera through `viewer.restoreCamera`, then select the saved node and fly to it when there is one.

#### Scenario: Incomplete view
- **WHEN** a saved view lacks a camera quaternion
- **THEN** `restoreView` toasts `Cannot restore: camera state is incomplete` and changes nothing

#### Scenario: Tasks request fails
- **WHEN** `/api/agent/tasks` fails
- **THEN** `loadRecentViews` returns an empty list
