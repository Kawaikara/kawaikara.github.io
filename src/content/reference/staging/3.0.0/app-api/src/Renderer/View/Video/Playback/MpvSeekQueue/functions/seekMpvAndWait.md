---
title: "seekMpvAndWait()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Waits for the native seek/restart pair, not merely the IPC acknowledgement."
displayPath: "Renderer/View/Video/Playback/MpvSeekQueue"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Renderer/View/Video/Playback/MpvSeekQueue/functions/seekMpvAndWait.md"
symbolKind: "Function"
---
> **seekMpvAndWait**(`player`, `seconds`, `signal`, `timeoutMs?`): `Promise`\<`void`\>

Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:12](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L12)

Waits for the native seek/restart pair, not merely the IPC acknowledgement.

## Parameters

### player

[`SeekPlayer`](/api/staging/3.0.0/app/Renderer/View/Video/Playback/MpvSeekQueue/interfaces/SeekPlayer/)

### seconds

`number`

### signal

`AbortSignal`

### timeoutMs?

`number` = `8000`

## Returns

`Promise`\<`void`\>
