## MODIFIED Requirements

### Requirement: Voice recognition
`VoiceCommands.init()` SHALL create a `SpeechRecognition` (or `webkitSpeechRecognition`) for `en-US` with one result per utterance, and return false when `enabled` is false. It SHALL restart listening after results, `no-speech` and `end` while enabled, and SHALL turn itself off on `aborted` or `not-allowed`, passing the error to `onError`. While off, nothing SHALL start listening.

#### Scenario: No speech API
- **WHEN** the browser has no speech recognition
- **THEN** `init()` returns false and the toast `Voice unavailable. Using keyboard shortcuts (Ctrl+Shift+H/S/R).` is shown

#### Scenario: Microphone denied
- **WHEN** `requestMicrophonePermission()` is refused
- **THEN** the toast `Microphone access denied. Using keyboard shortcuts.` is shown
