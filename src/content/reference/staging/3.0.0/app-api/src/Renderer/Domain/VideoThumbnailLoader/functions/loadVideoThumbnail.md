---
title: "loadVideoThumbnail()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Defined in: src/Renderer/Domain/VideoThumbnailLoader.ts:27"
displayPath: "Renderer/Domain/VideoThumbnailLoader"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Renderer/Domain/VideoThumbnailLoader/functions/loadVideoThumbnail.md"
symbolKind: "Function"
---
> **loadVideoThumbnail**(`path`, `loadNativeThumbnail`): `Promise`\<`string` \| `undefined`\>

Defined in: [src/Renderer/Domain/VideoThumbnailLoader.ts:27](https://github.com/fabyday/kawaikara/blob/8d72d56/Renderer/Domain/VideoThumbnailLoader.ts#L27)

Loads a native thumbnail and falls back to libmpv on Windows.

## Parameters

### path

`string`

### loadNativeThumbnail

(`path`) => `Promise`\<`string` \| `undefined`\>

## Returns

`Promise`\<`string` \| `undefined`\>
