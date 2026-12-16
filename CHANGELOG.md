# Changelog

All notable changes to the CometChat Calls SDK for JavaScript are documented here.

This project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html). Released versions are published to npm as [`@cometchat/calls-sdk-javascript`](https://www.npmjs.com/package/@cometchat/calls-sdk-javascript).

## 5.2.0 — 2026-12-16

### Added

- **Switch a voice call to video.** In a one-to-one voice call (`isPeerCall: true`, `sessionType: 'VOICE'`), set `hideSwitchToVideoCallButton: false` to show a camera button that asks the other participant to turn on video. When they accept, the call becomes a video call for both. The button shows only when the other participant's SDK supports the switch.
  - `switchToVideoVersion` picks the flow. `'v2'` (the default) adds a confirm step with a camera preview, a 30-second timeout and a notice with the outcome. `'v1'` sends the request in one tap and shows a plain Accept or Reject prompt, as in v4. The two versions work with each other and with v4. Sessions started with the v4 `CallSettings` use `'v1'`.
  - `CometChatCalls.requestSwitchToVideo()` starts the switch from the app's own button. Pass `{ skipConfirmation: true }` to send the request without the confirm step.
  - The `onCallSwitchedToVideo` event fires once when the call becomes a video call.
  - The deprecated `switchToVideoCall()` now calls `requestSwitchToVideo()`, and the v4 `showSwitchToVideoCallButton(...)` setting works again.
- **`spotlightTilePosition` session setting.** Sets the corner where the spotlight layout's small tile starts: `'TOP_LEFT'`, `'TOP_RIGHT'`, `'BOTTOM_LEFT'` or `'BOTTOM_RIGHT'` (the default).
- **`hideParticipantLabel` session setting.** Hides the name label on video tiles. The v4 `MainVideoContainerSetting.setNameLabelParams(...)` visibility now maps to it.
- **Right-to-left layouts.** When the call container inherits `dir="rtl"`, the call screen mirrors: the tile grid, participant panel, sidebar pagination, toasts and menus. Participant names and the call title keep their own text direction.

### Changed

- A remote camera that stops sending frames on a healthy connection now shows a neutral "Video paused" instead of blaming the other participant's connection.
- When a screen share is on stage, only the shared screen is requested at stage quality, not the sharer's camera as well.
- `getParticipants()` and `onParticipantListChanged` include remote participants whose `uid` is not known yet, with `uid` left `undefined`. A participant on an older SDK never sends a `uid`; previously such a participant was left out, and a caller ringing them stayed on "Ringing".
- The bundled WebRTC library is updated. It fixes remote audio or video that did not play after a call moved between the peer-to-peer link and the media server, and video interruptions reported when the video was still playing.

### Fixed

- Selecting a microphone while muted now takes effect when the user unmutes. Previously the call kept sending the old microphone.
- The previous camera and microphone are released after `setVideoInputDevice()` / `setAudioInputDevice()`, so the camera light and microphone no longer stay in use.
- Two camera switches in a row no longer make the SDK reopen cameras in a loop.
- With a virtual background on, switching cameras no longer sends the camera to other participants without the background.
- A voice call starts with its camera off, and a camera the user turned off stays off after a reconnect.
- Leaving during a reconnect ends the session and fires `onSessionLeft` and `onConnectionClosed`. Ending a one-to-one call no longer logs `Error leaving conference: timeout`.
- Remote audio elements no longer pile up when a call moves between the peer-to-peer link and the media server.
- An error thrown by an app's event listener no longer stops the SDK's own handling of that event.

## 5.1.1 — 2026-11-25

### Added

- **Screen share audio.** When the user shares a tab or the system with audio, the audio is mixed into their microphone audio, so every participant and the recording hear it. Desktop Chromium browsers only (Chrome, Edge, Opera, Brave); other browsers share the screen without audio. Turn it off with the `enableScreenShareAudio` session setting (default `true`), check support with `CometChatCalls.isScreenShareAudioSupported()`, and listen for `onScreenShareAudioStarted` and `onScreenShareAudioStopped`.
- **`storageMode` app setting** (`'local'` or `'session'`), matching the Chat SDK's `CometChat.StorageMode`. When it is not set, the SDK detects the mode from the Chat SDK's data. Set it when the app switches storage modes in one tab, or uses the Calls SDK before `CometChat.init()` in session mode.

### Changed

- The call screen warns the user when their audio can't reach the call: the connection to the media server is up, but its encryption handshake doesn't finish (often a firewall or VPN). The other participants are told too, and the SDK retries the media connection up to twice per call.
- Camera tiles show why a remote video is paused: your low bandwidth, the other participant's poor connection, or a poor connection.
- In-call labels, titles and placeholders that were still hardcoded in English now follow the configured locale.

### Fixed

- `init()` now reads the logged-in user saved by the Chat SDK correctly, including in session storage mode. Previously the SDK could log the user out and back in, or pick up a stale user from local storage. `logout()` removes the Calls login from every storage it was saved in.
- A moderator mute or video pause that arrives before the participant's microphone or camera has started is no longer lost. The participant stays muted, and `onParticipantAudioMuted` / `onParticipantVideoPaused` fire once.
- `initiateCall(...)` to a user always starts a peer call, so the call ends for both participants when either one leaves.

## 5.1.0 — 2026-10-28

### Added

- **Ringing.** `CometChatCalls.initiateCall(...)` starts a call to a user or group and prepares its session, `CometChatCalls.connect(sessionId, ...)` prepares a session while it rings so answering joins almost immediately, and `CometChatCalls.endCall(...)` ends it with an `EndCallStatus` (`rejected`, `cancelled`, `busy` or `unanswered`) that the other side receives. See the [ringing sample](sample-apps/cometchat-calls-sample-app-ringing-react).
- **`CometChatCalls.getActiveSession()`** returns the live session, with `leave()`, `isSessionJoined()`, `isSessionActive()`, `getParticipants()` and `prepareStatus` on the session object.
- **`onConnected` and `onParticipantConnected` events**, which fire while a session is prepared and before the user joins.

### Changed

- Screen sharing quality: a shared screen on stage is capped at 1080p, and its lower quality layers are kept so viewers on weaker connections still receive it.

### Fixed

- A participant is no longer shown as muted when their audio track has not been identified yet.
- The session no longer stays open after the user is removed from the call.
- One-to-one calls no longer show a reconnecting state and hold the call when the direct peer-to-peer link drops while the media server link is still up.

## 5.0.8 — 2026-10-15

### Added

- **`onVirtualBackgroundFailed` event.** Subscribe with `CometChatCalls.addEventListener('onVirtualBackgroundFailed', listener)` to learn when the virtual background fails for good. The payload is a `VirtualBackgroundFailure` whose `reason` is `'initialization'`, `'inference'` or `'image'`. Applying another background from the listener retries it.

### Changed

- When the virtual background fails for good, the SDK now pauses the local video and resets the background to none, so the camera is never sent without the background the user chose. Previously, frames that could not be segmented were sent unprocessed, and after repeated failures the background was removed for the rest of the call.
- Peer-to-peer connections are no longer used when `autoStartRecording` is enabled. The recorder always joins as a participant, so a peer-to-peer connection would only be torn down again.

### Fixed

- The camera now turns off when a session is left while a background change is still in progress, for example when `clearVirtualBackground()` is called right before `leaveSession()`.
- `clearVirtualBackground()`, `setVirtualBackgroundBlurLevel()` and `setVirtualBackgroundImage()` now also update the background picker, which previously kept highlighting the last tile chosen in the UI.
- Hiding or detaching the call container before the call UI unmounts, for example when a call ends, no longer throws an uncaught "Container dimensions and number of tiles must be positive" error.

## 5.0.7 — 2026-10-07

### Added

- **Virtual Background V2 engine.** An optional segmentation engine, enabled per session with `virtualBackground.enableV2`. It is **off by default**; when it is enabled and V2 cannot run, the SDK falls back to the previous engine automatically.
- **Custom virtual background images** supplied through session settings. Pass `virtualBackground.images` as URL strings or `{ src, label }` objects. User-uploaded images can be turned off with `allowUserImages: false`, and the blur option with `allowBlur: false`.
- **Self-hosted virtual background assets** via `virtualBackground.assetsBaseUrl`, for apps that serve the models, WebAssembly files and inference worker from their own infrastructure.

### Changed

- Replaced the built-in virtual backgrounds with a fixed set of six named defaults, exported as `DEFAULT_VIRTUAL_BACKGROUND_IMAGES` so they can be extended rather than replaced.
- Exported the virtual background configuration types `VirtualBackgroundConfig` and `VirtualBackgroundImage`.
- Stopped showing "joined" and "left" notifications in one-to-one calls, where they are redundant.

### Fixed

- Virtual background assets now load from the production CDN. Earlier versions fetched the segmentation models and WebAssembly files from the staging CDN.
- Background image failures now surface during V2 initialization instead of failing silently.
- The virtual background configuration is cleared on store reset, and uploaded backgrounds are dropped when `allowUserImages` is `false`.

## 5.0.6 — 2026-09-14

### Fixed

- Audio now plays in Instagram's in-app browser, where Chrome's autoplay policy blocked it. A manual play button is shown when autoplay is blocked.
- Videos now resume reliably after the app returns to the foreground.

