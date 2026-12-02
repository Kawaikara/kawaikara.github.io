---
title: "SeekPlayer"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Native operations used by the unmodified electron-mpv-video element."
displayPath: "Renderer/View/Video/Playback/MpvSeekQueue"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Renderer/View/Video/Playback/MpvSeekQueue/interfaces/SeekPlayer.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:2](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L2)

Native operations used by the unmodified electron-mpv-video element.

## Extends

- `EventTarget`

## Methods

### pause()

> **pause**(): `Promise`\<`void`\>

Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:6](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L6)

Silences intermediate seek output.

#### Returns

`Promise`\<`void`\>

### play()

> **play**(): `Promise`\<`void`\>

Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:8](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L8)

Restores the pre-seek playback intent after the final target settles.

#### Returns

`Promise`\<`void`\>

***

### seek()

> **seek**(`seconds`): `Promise`\<`void`\>

Defined in: [src/Renderer/View/Video/Playback/MpvSeekQueue.ts:4](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Video/Playback/MpvSeekQueue.ts#L4)

Accepts a seek command, but does not wait for decoded output.

#### Parameters

##### seconds

`number`

#### Returns

`Promise`\<`void`\>
