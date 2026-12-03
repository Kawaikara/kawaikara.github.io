---
title: "PictureInPictureVisibilityWindow"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Minimal native window state shared by internal and Provider PiP."
displayPath: "Main/Functional/Window/PictureInPicture/PictureInPictureVisibility"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility/interfaces/PictureInPictureVisibilityWindow.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts:4](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts#L4)

Minimal native window state shared by internal and Provider PiP.

## Methods

### getBounds()

> **getBounds**(): `Rectangle`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts:12](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts#L12)

Current screen-space bounds, including native dragging and resizing.

#### Returns

`Rectangle`

### isDestroyed()

> **isDestroyed**(): `boolean`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts:6](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts#L6)

Whether the native host has been destroyed.

#### Returns

`boolean`

***

### isMinimized()

> **isMinimized**(): `boolean`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts:10](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts#L10)

Whether the host has been minimized.

#### Returns

`boolean`

***

### isVisible()

> **isVisible**(): `boolean`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts:8](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts#L8)

Whether the native host is actually presented.

#### Returns

`boolean`
