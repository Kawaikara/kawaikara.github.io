---
title: "PictureInPictureVisibilityWindow"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts:4"
displayPath: "Main/Functional/Window/PictureInPicture/PictureInPictureVisibility"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility/interfaces/PictureInPictureVisibilityWindow.md"
symbolKind: "Interface"
---
Minimal native window state shared by internal and Provider PiP.

## Methods

### getBounds()

> **getBounds**(): `Rectangle`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts:12](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts#L12)

Current screen-space bounds, including native dragging and resizing.

#### Returns

`Rectangle`

### isDestroyed()

> **isDestroyed**(): `boolean`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts:6](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts#L6)

Whether the native host has been destroyed.

#### Returns

`boolean`

***

### isMinimized()

> **isMinimized**(): `boolean`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts:10](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts#L10)

Whether the host has been minimized.

#### Returns

`boolean`

***

### isVisible()

> **isVisible**(): `boolean`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts:8](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts#L8)

Whether the native host is actually presented.

#### Returns

`boolean`
