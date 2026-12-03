---
title: "waitForChromiumVideo()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Waits until Chromium has decoded video metadata for the selected source."
displayPath: "Renderer/View/Video/Playback/ChromiumSource"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Renderer/View/Video/Playback/ChromiumSource/functions/waitForChromiumVideo.md"
symbolKind: "Function"
---
> **waitForChromiumVideo**(`video`, `labels`): [`PlaybackSourceValidation`](/api/staging/3.0.0/app/Renderer/View/Video/Types/interfaces/PlaybackSourceValidation/)

Defined in: [src/Renderer/View/Video/Playback/ChromiumSource.ts:105](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/View/Video/Playback/ChromiumSource.ts#L105)

Waits until Chromium has decoded video metadata for the selected source.

## Parameters

### video

`HTMLVideoElement`

### labels

[`VideoMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/VideoMessages/)

## Returns

[`PlaybackSourceValidation`](/api/staging/3.0.0/app/Renderer/View/Video/Types/interfaces/PlaybackSourceValidation/)
