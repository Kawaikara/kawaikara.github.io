---
title: "getTimelinePosition()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Resolves the slider position for live playback, finite ranges and unavailable timelines."
displayPath: "Renderer/View/Video/Presentation"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Renderer/View/Video/Presentation/functions/getTimelinePosition.md"
symbolKind: "Function"
---
> **getTimelinePosition**(`range`, `time`, `isHls`, `followingLive`): `number`

Defined in: [src/Renderer/View/Video/Presentation.ts:231](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Video/Presentation.ts#L231)

Resolves the slider position for live playback, finite ranges and unavailable timelines.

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
