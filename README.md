# Holocron VR

[![CI](https://github.com/Yoda-Man/Holocron/actions/workflows/ci.yml/badge.svg)](https://github.com/Yoda-Man/Holocron/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**See your codebase as a 3D constellation.** Holocron VR draws a workspace's Graphify knowledge graph in [YodaMan](https://github.com/Yoda-Man/yodaman). Every file and symbol is a glowing sphere, and every line is a real link between them. Explore it with a mouse and keyboard, or in a WebXR headset.

![The constellation of YodaMan's own code](assets/screenshots/overview.png)

## Use it

Holocron comes with YodaMan, so there is nothing to install. Start YodaMan, select a workspace that has a graph, and click **Load in VR** in the Chat tab. You do not need a headset.

The **[user manual](USER_MANUAL.md)** covers every control.

| Inspect | Filter | Replay |
|---|---|---|
| ![Details of a selected class](assets/screenshots/node-detail.png) | ![The filter panel](assets/screenshots/filters.png) | ![History part way through a replay](assets/screenshots/history.png) |
| See what a node uses, what uses it, and its code. | Hide tests, docs or third-party code, or pick languages. | Watch the codebase grow through its Git history. |

## Privacy

- Holocron sends no code, file names or usage data to any outside server. It talks only to YodaMan on your own computer.
- It does not record or save your voice. Voice commands use the browser's own speech recognition, and some browsers, Chrome among them, send audio to their maker's server for that. Turn voice off to avoid it.
- CI scans the source for outside network requests and fails if it finds one.

## What is in this repository

| Part | Used by YodaMan |
|---|---|
| `main.js` and `plugin.json`: the plugin's entry and manifest | Yes. YodaMan ships a copy |
| The layout engine: C++ in `wasm-src/`, compiled to WebAssembly, and `frontend/bindLayoutEngine.js` | Yes. YodaMan ships a copy |
| The viewer in `frontend/` and its data code in `backend/` | No. It is a separate viewer for programs that want to host one |

The screen YodaMan opens is part of YodaMan itself, in `src/components/HolocronVrModal.jsx` and `src/holocron/`.

The release zip holds the built plugin on its own, for people who work with this repository. YodaMan users do not need it.

```
holocron-vr/
├── main.js                   Entry point: YodaMan lifecycle hooks
├── plugin.json               Manifest: name, version, permissions
├── frontend/
│   ├── VRViewer.js           Three.js scene: nodes, edges, level of detail, filters
│   ├── VRController.js       WebXR session and controller input
│   ├── InfoPanel.jsx         Details of the selected node
│   ├── SettingsPanel.jsx     Settings drawer
│   ├── UIPanel.jsx           Plugin card
│   ├── clusterIndex.js       Cluster lookup
│   ├── voiceCommands.js      Speech recognition and a 22-command grammar
│   ├── layoutWorker.js       Web Worker that runs the layout
│   └── bindLayoutEngine.js   Binds the compiled engine
├── backend/
│   ├── graphProcessor.js     Turns Graphify data into nodes, edges and clusters
│   └── ignoredPaths.js       Folders the third-party filter hides
├── wasm-src/                 C++ layout engine with 43 `wasm_simd128.h` intrinsics
├── scripts/                  Benchmarks, packaging, privacy scan and the 40-test suite for the engine
├── tests/                    358 automated tests
│   ├── unit/                 298 Jest tests
│   ├── integration/          57 Playwright tests (API, lifecycle, WebAssembly)
│   └── privacy/              3 Playwright tests (network isolation)
└── openspec/                 What the code must do
```

## Development

You need Node.js 24 or later. Building the layout engine also needs [Emscripten](https://emscripten.org/docs/getting_started/downloads.html).

```bash
git clone https://github.com/Yoda-Man/Holocron.git
cd Holocron
npm install
npm run build:wasm
npm run build
```

`npm run build` makes `dist/` and the release zip.

| Command | What it does |
|---|---|
| `npm run dev` | Rebuilds when a file changes |
| `npm run test:unit` | Runs the 298 unit tests. Build the engine first |
| `npm run test:unit:coverage` | The same, with a coverage report |
| `npm run test:int` | Runs the 57 integration tests |
| `npm run test:wasm` | Checks the compiled engine |
| `npm run bench:layout` | Times the layout |
| `npm run bench:fps` | Measures the frame rate |
| `npm run bench:memory` | Looks for memory leaks |
| `npm run clean` | Removes `dist/` |

Playwright needs a browser: run `npx playwright install chromium` once.

## Contributing

1. Branch from `dev`.
2. Describe the change with OpenSpec in `openspec/changes/` first.
3. Add a test for every fix and feature.
4. Update this README and the [user manual](USER_MANUAL.md) if people will notice the change.
5. Run `npm run test:unit` and `npm run test:int`, then open a pull request against `dev`.

Holocron must never make a network request to an outside server.

[Report a bug or suggest a feature](https://github.com/Yoda-Man/Holocron/issues/new)

## License

[MIT](LICENSE)
