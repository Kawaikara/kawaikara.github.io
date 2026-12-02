---
title: "getPlaybackErrorMessage()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Chooses the source-specific error before the backend-specific fallback."
displayPath: "Renderer/View/Video/Presentation"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Renderer/View/Video/Presentation/functions/getPlaybackErrorMessage.md"
symbolKind: "Function"
---
> **getPlaybackErrorMessage**(`reason`, `labels`, `kind`, `backend`): `string`

Defined in: [src/Renderer/View/Video/Presentation.ts:159](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Renderer/View/Video/Presentation.ts#L159)

Chooses the source-specific error before the backend-specific fallback.

## Parameters

### reason

`unknown`

### labels

[`VideoMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/VideoMessages/) \| `undefined`

### kind

`"local"` \| `"hls"`

### backend

[`PlaybackBackend`](/api/staging/3.0.0/app/Renderer/View/Video/Types/type-aliases/PlaybackBackend/)

## Returns

`string`
