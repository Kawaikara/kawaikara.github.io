---
title: "loadVideoThumbnail()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Loads a native thumbnail and falls back to libmpv on Windows."
displayPath: "Renderer/Domain/VideoThumbnailLoader"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Renderer/Domain/VideoThumbnailLoader/functions/loadVideoThumbnail.md"
symbolKind: "Function"
---
> **loadVideoThumbnail**(`path`, `loadNativeThumbnail`): `Promise`\<`string` \| `undefined`\>

Defined in: [src/Renderer/Domain/VideoThumbnailLoader.ts:27](https://github.com/fabyday/kawaikara/blob/549a353/src/Renderer/Domain/VideoThumbnailLoader.ts#L27)

Loads a native thumbnail and falls back to libmpv on Windows.

## Parameters

### path

`string`

### loadNativeThumbnail

(`path`) => `Promise`\<`string` \| `undefined`\>

## Returns

`Promise`\<`string` \| `undefined`\>
