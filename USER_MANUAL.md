# Holocron VR user manual

**Version 0.6.8.** Holocron shows a workspace's Graphify knowledge graph as a 3D constellation, on your screen or in a VR headset.

1. [Open Holocron](#1-open-holocron)
2. [Read the constellation](#2-read-the-constellation)
3. [Move around](#3-move-around)
4. [Search and inspect](#4-search-and-inspect)
5. [Filters](#5-filters)
6. [Change heatmap and history](#6-change-heatmap-and-history)
7. [Voice commands](#7-voice-commands)
8. [VR headset](#8-vr-headset)
9. [Troubleshooting](#9-troubleshooting)
10. [Privacy](#10-privacy)

[Appendix: the viewer in this repository](#appendix-the-viewer-in-this-repository)

---

## 1. Open Holocron

Holocron comes with YodaMan. There is nothing to install.

1. Start YodaMan and select a workspace that has a Graphify graph. If it has none, build one in the **Graph** tab first.
2. In the **Chat** tab, click **Load in VR**. You do not need a headset.

Holocron fills the window. Click the **X** at the top right to go back.

If you do not see **Load in VR**, check that Holocron VR is enabled in the **Plugins** tab.

You can also click **View in VR** under a chat answer that names files.

![The constellation of YodaMan's own code](assets/screenshots/overview.png)

---

## 2. Read the constellation

| What you see | What it means |
|---|---|
| **Sphere** | A file, function or other symbol in the graph |
| **Size** | How many links it has. Bigger means more connected |
| **Colour** | The cluster it belongs to. Graphify groups code that is closely linked |
| **Line** | A link between two spheres, such as an import or a call |
| **Ring** | The sphere you have selected |

The top bar shows how many nodes, edges and clusters are on screen.

**Clusters** at the top left lists up to nine clusters. Click one to fly to its most connected member.

Holocron shows the 1,500 most connected nodes by default. Use the menu in the top bar to choose 500, 1,500 or 4,000. Fewer nodes run faster.

The badge in the top bar names the layout. **Force layout** is the normal one. **Basic layout** means the layout engine could not run, so Holocron used a simple spiral. Point at the badge to see why.

---

## 3. Move around

| Action | Control |
|---|---|
| Orbit | Drag |
| Pan | Right-drag |
| Zoom | Scroll |
| Inspect a sphere | Click it |

| Key | What it does |
|---|---|
| `/`, `Cmd+K` or `Ctrl+K` | Search |
| `R` | Reset the camera and clear the selection |
| `V` | Start or stop listening for a voice command |
| `H` | Open or close history |
| `Space` | Play or pause, while history is open |
| `Esc` | Clear the search, then the selection, then close the filters |

**Reset view** at the bottom of the screen does the same as `R`. It is hidden while history is open.

---

## 4. Search and inspect

Type a file or symbol name in the search box. Up to eight matches appear, best first. Press `Enter` for the first one, or click any of them, and the camera flies there. Search only finds nodes that are on screen.

Click a sphere to open its details:

![Details of a selected class](assets/screenshots/node-detail.png)

| Part | What it shows |
|---|---|
| **Links** | All of its links |
| **Uses** | What it depends on |
| **Used by** | What depends on it |
| **Changes** | How often its file changed in the last 30 days, from Git |
| **Ask Agent** | Closes Holocron and puts a question about this node in the chat box |
| **Open in editor** | Opens the file in your editor |
| **Uses** and **Used by** lists | Up to eight of each. Click one to fly to it |
| **Code** | A preview of the file at that line |

Click the file path to copy it.

If you go from one node to another through search, a cluster or these lists, Holocron lights up the shortest chain of links between them for a few seconds.

---

## 5. Filters

Click the sliders button in the top bar.

![The filter panel](assets/screenshots/filters.png)

| Filter | At the start | What it does |
|---|---|---|
| **Hide tests** | Off | Hides test files |
| **Hide docs** | Off | Hides Markdown, text and other documents |
| **Hide third-party** | On | Hides `node_modules`, `vendor`, virtual environments, `dist` and `build` folders, and minified files |
| **Recent changes only** | Off | Shows only files changed in the last 30 days. Needs Git changes in that time |
| **Language** | All | Shows only the languages you pick |

The number on the button counts the filters that are on.

---

## 6. Change heatmap and history

**Heatmap.** Click the flame button to colour the constellation by how often each file changed in the last 30 days. Blue is quiet, amber is busier and red is busiest.

**History.** Click the clock button or press `H` to replay up to the last year of Git history. Files appear as they were added, and the colours show activity in the two weeks before the date.

![History part way through a replay](assets/screenshots/history.png)

Click play, or drag along the bar to pick a date. A full replay takes about 20 seconds. **Now** jumps to today.

Both need a workspace that is a Git repository.

---

## 7. Voice commands

Click the microphone or press `V`, then speak. Holocron listens for one command at a time.

| Say | What happens |
|---|---|
| "Where is AuthService", "find ...", "fly to ...", "show me ...", "go to ..." | Flies to the best match on screen |
| "Reset", "home" | Resets the camera |
| "Clear", "deselect" | Clears the selection |
| "Hide tests", "show tests" | Changes the tests filter |
| "Hide docs", "show docs" | Changes the docs filter |
| "Hide third party", "show third party" | Changes the third-party filter |
| "Heatmap on", "heatmap off" | Turns the heatmap on or off |
| "Play history", "pause", "now" | Plays, pauses or leaves history |

You can say a name as separate words: "auth service" finds `AuthService`.

To turn voice off, clear **Voice input** under **Voice Settings** in the Chat tab.

---

## 8. VR headset

You need a headset that your browser can use through WebXR.

1. Connect the headset to your computer and wake it.
2. Open Holocron. The **VR** button in the top bar turns on when the browser finds the headset.
3. Click **VR** and allow access if the browser asks.

The constellation appears in front of you, a few metres wide.

| Action | Control |
|---|---|
| Select a sphere | Point at it and pull the trigger |
| Clear the selection | Point at empty space and pull the trigger |
| Turn or tilt the constellation | Hold the grip and move your hand |
| Make it bigger or smaller | Push the right thumbstick forward or back |

The details of the selected sphere float beside you. Click **VR** again on your computer to leave.

---

## 9. Troubleshooting

| What you see | What to do |
|---|---|
| `Could not start Holocron: Graphify graph not found` | Build the workspace's graph in the **Graph** tab, then open Holocron again |
| **Basic layout** in the top bar | Holocron still works. Point at the badge to read why the layout engine did not run |
| It is slow | Choose **500 nodes** in the top bar |
| **VR** is greyed out | The browser found no headset. Check that it is awake and connected, then open Holocron again |
| `Headset connection failed` | Check that the headset is awake and connected, and that the browser may use it |
| The microphone is greyed out | Point at it to read why. Either voice is off in Chat, or this browser has no speech recognition |
| `Microphone permission was denied` | Allow the microphone for YodaMan in your browser or system settings |
| `Voice input failed: network` | The browser's speech service cannot be reached. Try another browser, or use search |
| The flame button is greyed out | No file on screen changed in the last 30 days, history is open, or the workspace is not a Git repository |
| `No git history for this workspace` | The workspace is not a Git repository, or has no commits in the last year |
| A file is missing | It may be filtered out, or not among the most connected nodes. Check the filters, then choose more nodes |

---

## 10. Privacy

- **Your code stays on your computer.** Holocron reads the graph, Git history and file previews from YodaMan on your own machine, and draws them there. It sends nothing to any outside server.
- **Holocron does not record or save your voice.** The browser's own speech recognition turns speech into text. Some browsers, Chrome among them, send the audio to their maker's server to do that. Turn voice off to avoid it.
- **There is no telemetry.** If Holocron fails to start, YodaMan writes the error to its own log on your computer.

---

## Appendix: the viewer in this repository

YodaMan's Holocron screen is part of YodaMan. This repository holds the plugin's entry file and manifest, the layout engine that screen uses, and a second viewer in `frontend/` for programs that want to host one themselves. YodaMan does not open that second viewer.

Its settings drawer has its own filters, which are not in YodaMan's screen:

- **Show test files**
- **Show third-party code**
- **Show generated files**
- **Only changed in 30 days**
- **Language**

See the [README](README.md) for how to build and test it.
