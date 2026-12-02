---
title: "monitorMpvSourceValidation()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Monitors whether the next libmpv source becomes a decodable video."
displayPath: "Renderer/View/Video/Playback/MpvSource"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Renderer/View/Video/Playback/MpvSource/functions/monitorMpvSourceValidation.md"
symbolKind: "Function"
---
> **monitorMpvSourceValidation**(`player`, `labels`): [`PlaybackSourceValidation`](/api/staging/3.0.0/app/Renderer/View/Video/Types/interfaces/PlaybackSourceValidation/)

Defined in: [src/Renderer/View/Video/Playback/MpvSource.ts:11](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Video/Playback/MpvSource.ts#L11)

Monitors whether the next libmpv source becomes a decodable video.

## Parameters

### player

`MpvVideoElement`

### labels

[`VideoMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/VideoMessages/)

## Returns

[`PlaybackSourceValidation`](/api/staging/3.0.0/app/Renderer/View/Video/Types/interfaces/PlaybackSourceValidation/)
