---
title: "PictureInPicturePointerActions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Semantic operations requested by native pointer input."
displayPath: "Main/Functional/Window/PictureInPicture/PictureInPictureInput"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Window/PictureInPicture/PictureInPictureInput/interfaces/PictureInPicturePointerActions.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureInput.ts:24](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/PictureInPicture/PictureInPictureInput.ts#L24)

Semantic operations requested by native pointer input.

## Methods

### activate()

> **activate**(`action`): `void`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureInput.ts:26](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/PictureInPicture/PictureInPictureInput.ts#L26)

Dispatches a trusted control action.

#### Parameters

##### action

`"restore"` \| `"playback"`

#### Returns

`void`

### interruptResize()

> **interruptResize**(): `void`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureInput.ts:28](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/PictureInPicture/PictureInPictureInput.ts#L28)

Stops automatic movement before a user drag begins.

#### Returns

`void`

***

### updateAspectRatio()

> **updateAspectRatio**(`ratio`): `void`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureInput.ts:30](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Window/PictureInPicture/PictureInPictureInput.ts#L30)

Applies the deferred video shape after releasing a drag.

#### Parameters

##### ratio

`number`

#### Returns

`void`
