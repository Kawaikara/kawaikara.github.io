---
title: "createVideoEffectWorker()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Page-side transport: one transferable decoded frame at a time, never a frame backlog or audio IPC."
displayPath: "Main/Inject/VideoEffectWorker"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Inject/VideoEffectWorker/functions/createVideoEffectWorker.md"
symbolKind: "Function"
---
> **createVideoEffectWorker**(`video`, `canvas`, `signal`, `workerSource`, `gzipBase64`, `scale`, `options`): `Promise`\<\{ `dispose`: `Promise`\<`void`\>; `render`: `Promise`\<`void`\>; \}\>

Defined in: [src/Main/Inject/VideoEffectWorker.ts:117](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Inject/VideoEffectWorker.ts#L117)

Page-side transport: one transferable decoded frame at a time, never a frame backlog or audio IPC.

## Parameters

### video

`HTMLVideoElement`

### canvas

`HTMLCanvasElement`

### signal

`AbortSignal`

### workerSource

`string`

### gzipBase64

`string`

### scale

`number`

### options

`Readonly`\<`Record`\<`string`, `unknown`\>\>

## Returns

`Promise`\<\{ `dispose`: `Promise`\<`void`\>; `render`: `Promise`\<`void`\>; \}\>
