---
title: "getTimelineProgress()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Keeps live-edge behavior distinct from finite seek-range progress."
displayPath: "Renderer/View/Video/Presentation"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Renderer/View/Video/Presentation/functions/getTimelineProgress.md"
symbolKind: "Function"
---
> **getTimelineProgress**(`range`, `time`, `isHls`, `followingLive`): `number`

Defined in: [src/Renderer/View/Video/Presentation.ts:216](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Video/Presentation.ts#L216)

Keeps live-edge behavior distinct from finite seek-range progress.

## Parameters

### range

[`VideoSeekRange`](/api/staging/3.0.0/app/Renderer/View/Video/Types/interfaces/VideoSeekRange/) \| `undefined`

### time

`number`

### isHls

`boolean`

### followingLive

`boolean`

## Returns

`number`
