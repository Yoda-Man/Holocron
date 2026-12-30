## MODIFIED Requirements

### Requirement: Worker protocol
`layoutWorker.js` SHALL post `{ type: 'ready' }` on start and again with `wasmAvailable` once loading ends. A `layout` message SHALL post `progress` and then `result` with a transferred `positions` Float32Array, `nodeCount`, `layoutTimeMs` and `engine` (`wasm` or `js`).

#### Scenario: Empty graph
- **WHEN** a `layout` message has no nodes
- **THEN** the worker posts an `error` with code 4 and `fallback: false`, saying the graph has no nodes

#### Scenario: Unknown message
- **WHEN** a message has an unknown type
- **THEN** the worker logs `[VR] Unknown message type: <type>`

### Requirement: Refinement
A `refine` message SHALL call `update_positions(maxIterations)`, 50 by default, and post `partial` positions with the returned energy. With no engine or no graph loaded it SHALL post the error `Refinement not available in JS fallback mode`. A finished layout SHALL keep its engine memory until the next layout, so refinement has positions to move.

#### Scenario: JS mode refinement
- **WHEN** a `refine` message arrives and the engine did not load
- **THEN** the worker posts that error with `fallback: false`

#### Scenario: Refine after layout
- **WHEN** a `refine` message follows a WASM layout of three nodes
- **THEN** the worker posts `partial` with nine position values

### Requirement: Layout cache
`layoutStore.js` SHALL store layouts in IndexedDB database `constellation-vr-layout-cache`, store `layouts`, keyed `<workspacePath>|<graphHash>`, keeping at most 10 entries per workspace by least recent use. No method SHALL throw when IndexedDB is unavailable: each resolves to `false` or `null`, and `getStats` to empty counts.

#### Scenario: Corrupt entry
- **WHEN** `load` finds positions that are not a Float32Array or whose length is not `nodeCount * 3`
- **THEN** the entry is removed and `load` returns null

#### Scenario: No IndexedDB
- **WHEN** `indexedDB` is undefined
- **THEN** `save` returns false and `load` returns null
