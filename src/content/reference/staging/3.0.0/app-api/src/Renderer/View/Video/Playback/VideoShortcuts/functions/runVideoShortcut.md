---
title: "runVideoShortcut()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Video/Playback/VideoShortcuts.ts:11"
displayPath: "Renderer/View/Video/Playback/VideoShortcuts"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Video/Playback/VideoShortcuts/functions/runVideoShortcut.md"
symbolKind: "Function"
---
> **runVideoShortcut**(`player`, `fallbackVideo`, `backend`, `state`, `shortcutId`, `seekSeconds`, `seekTo`): `Promise`\<`void`\>

Defined in: [src/Renderer/View/Video/Playback/VideoShortcuts.ts:11](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Video/Playback/VideoShortcuts.ts#L11)

Runs the video shortcut.

## Parameters

### player

`MpvVideoElement` \| `null`

### fallbackVideo

`HTMLVideoElement` \| `null`

### backend

[`PlaybackBackend`](/api/staging/3.0.0/app/Renderer/View/Video/Types/type-aliases/PlaybackBackend/)

### state

`MpvVideoState`

### shortcutId

`"video.frame-backward"` \| `"video.frame-forward"` \| `"video.seek-backward"` \| `"video.seek-forward"`

### seekSeconds

`number`

### seekTo

(`seconds`) => `void`

## Returns

`Promise`\<`void`\>
