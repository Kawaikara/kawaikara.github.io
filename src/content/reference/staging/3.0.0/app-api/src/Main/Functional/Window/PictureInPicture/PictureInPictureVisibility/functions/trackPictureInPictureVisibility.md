---
title: "trackPictureInPictureVisibility()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts:24"
displayPath: "Main/Functional/Window/PictureInPicture/PictureInPictureVisibility"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility/functions/trackPictureInPictureVisibility.md"
symbolKind: "Function"
---
> **trackPictureInPictureVisibility**(`window`, `getCursor`, `isActive`, `onChange`): [`PictureInPictureVisibilityTracker`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility/interfaces/PictureInPictureVisibilityTracker/)

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts:24](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts#L24)

Tracks native hover consistently even over Electron app-region drag surfaces.

## Parameters

### window

[`PictureInPictureVisibilityWindow`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility/interfaces/PictureInPictureVisibilityWindow/)

### getCursor

() => `Point`

### isActive

() => `boolean`

### onChange

(`visible`) => `void`

## Returns

[`PictureInPictureVisibilityTracker`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility/interfaces/PictureInPictureVisibilityTracker/)
