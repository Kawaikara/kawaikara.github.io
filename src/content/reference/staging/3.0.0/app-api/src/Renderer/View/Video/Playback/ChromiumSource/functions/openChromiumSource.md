---
title: "openChromiumSource()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/View/Video/Playback/ChromiumSource.ts:11"
displayPath: "Renderer/View/Video/Playback/ChromiumSource"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/View/Video/Playback/ChromiumSource/functions/openChromiumSource.md"
symbolKind: "Function"
---
> **openChromiumSource**(`video`, `source`, `volume`, `onFatalError`, `labels`): [`ChromiumSourceHandle`](/api/staging/3.0.0/app/Renderer/View/Video/Types/interfaces/ChromiumSourceHandle/)

Defined in: [src/Renderer/View/Video/Playback/ChromiumSource.ts:11](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/View/Video/Playback/ChromiumSource.ts#L11)

Opens the chromium source.

## Parameters

### video

`HTMLVideoElement`

### source

[`PlayerSource`](/api/staging/3.0.0/app/Renderer/View/Video/Types/interfaces/PlayerSource/)

### volume

`number`

### onFatalError

(`reason`) => `void`

### labels

[`VideoMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/VideoMessages/)

## Returns

[`ChromiumSourceHandle`](/api/staging/3.0.0/app/Renderer/View/Video/Types/interfaces/ChromiumSourceHandle/)
