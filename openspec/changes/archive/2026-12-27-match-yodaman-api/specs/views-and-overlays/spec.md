## MODIFIED Requirements

### Requirement: Filters
`setFilter(type, enabled)` SHALL accept only the keys `tests`, `thirdParty`, `generated`, `recent`, `dart`, `json`, `yaml`, `markdown`, `typescript`, `javascript` and `python`, warn `[VR] Unknown filter type: <type>` for any other key, and emit `filter-change`. A node SHALL be shown only when it passes every active filter. Hidden nodes and their glow SHALL be scaled to zero, and shown again when the filter turns off. `render` SHALL reset all filters to off.

#### Scenario: Unknown key
- **WHEN** `setFilter('rust', true)` is called
- **THEN** a warning is logged and nothing changes

#### Scenario: No filters
- **WHEN** every filter is off
- **THEN** every rendered node is visible

#### Scenario: Glow follows its node
- **WHEN** a filter hides a node without glow
- **THEN** the glow of every visible node is untouched

#### Scenario: Camera moves
- **WHEN** a filter has hidden a node and the camera moves nearer or further
- **THEN** the node stays hidden

### Requirement: Real change counts
After each `render`, the viewer SHALL fetch `/api/git/heatmap?path=<workspace>` without blocking and, for each entry of its `files`, set the matched node's change frequency from `changeCount` or `commits`. When at least one node matched, the rest SHALL become 0. It SHALL emit `change-frequency-loaded` with `applied` and `available`, and `hasRealChangeData()` SHALL report the result.

#### Scenario: Not a repository
- **WHEN** the heatmap request fails or returns an error status
- **THEN** change counts stay unknown and the view still renders

### Requirement: Time travel
`enableTimeTravelMode` SHALL fetch `/api/git/history?path=<workspace>` once per workspace (cached on the class), read its `commits`, show a bottom overlay with Play, a commit slider and commit details, and select the newest commit. Moving to a commit SHALL load its files from `/api/git/commit` when missing and pulse each matched node white and 1.7 times larger for 2 seconds.

#### Scenario: Play
- **WHEN** Play is pressed
- **THEN** the viewer steps one commit per second to the end and the button reads `Pause` while playing

#### Scenario: No history
- **WHEN** the history is empty
- **THEN** the slider and Play are disabled and the label reads `No Git history available`
