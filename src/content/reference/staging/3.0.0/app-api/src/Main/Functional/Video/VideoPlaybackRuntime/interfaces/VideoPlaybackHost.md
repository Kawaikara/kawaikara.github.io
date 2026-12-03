---
title: "VideoPlaybackHost"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Window operations required by the playback runtime, independent of ViewerRuntime."
displayPath: "Main/Functional/Video/VideoPlaybackRuntime"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Video/VideoPlaybackRuntime/interfaces/VideoPlaybackHost.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:14](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L14)

Window operations required by the playback runtime, independent of ViewerRuntime.

## Methods

### getView()

> **getView**(): `WebContentsView` \| `undefined`

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:16](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L16)

Returns the retained Video surface, if it still belongs to the viewer.

#### Returns

`WebContentsView` \| `undefined`

### isPictureInPicture()

> **isPictureInPicture**(): `boolean`

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:18](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L18)

Recovery must not replace a surface while it is hosted in PiP.

#### Returns

`boolean`

***

### replaceView()

> **replaceView**(`video`): `Promise`\<`boolean`\>

Defined in: [src/Main/Functional/Video/VideoPlaybackRuntime.ts:20](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoPlaybackRuntime.ts#L20)

Replaces the failed surface using the runtime's new renderer preferences.

#### Parameters

##### video

`WebContentsView`

#### Returns

`Promise`\<`boolean`\>
