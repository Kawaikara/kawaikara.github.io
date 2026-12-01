---
title: "PictureInPictureVisibilityTracker"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts:16"
displayPath: "Main/Functional/Window/PictureInPicture/PictureInPictureVisibility"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility/interfaces/PictureInPictureVisibilityTracker.md"
symbolKind: "Interface"
---
App-owned visibility subscription; no DOM hover/focus can override it.

## Methods

### dispose()

> **dispose**(): `void`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts:20](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts#L20)

Removes polling and resets the consumer's visible state.

#### Returns

`void`

### sync()

> **sync**(): `void`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts:18](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Window/PictureInPicture/PictureInPictureVisibility.ts#L18)

Reconciles current native pointer/window state immediately.

#### Returns

`void`
