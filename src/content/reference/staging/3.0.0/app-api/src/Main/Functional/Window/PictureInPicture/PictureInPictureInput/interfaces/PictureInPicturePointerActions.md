---
title: "PictureInPicturePointerActions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/Window/PictureInPicture/PictureInPictureInput.ts:24"
displayPath: "Main/Functional/Window/PictureInPicture/PictureInPictureInput"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Window/PictureInPicture/PictureInPictureInput/interfaces/PictureInPicturePointerActions.md"
symbolKind: "Interface"
---
Semantic operations requested by native pointer input.

## Methods

### activate()

> **activate**(`action`): `void`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureInput.ts:26](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Window/PictureInPicture/PictureInPictureInput.ts#L26)

Dispatches a trusted control action.

#### Parameters

##### action

`"restore"` \| `"playback"`

#### Returns

`void`

### interruptResize()

> **interruptResize**(): `void`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureInput.ts:28](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Window/PictureInPicture/PictureInPictureInput.ts#L28)

Stops automatic movement before a user drag begins.

#### Returns

`void`

***

### updateAspectRatio()

> **updateAspectRatio**(`ratio`): `void`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureInput.ts:30](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Window/PictureInPicture/PictureInPictureInput.ts#L30)

Applies the deferred video shape after releasing a drag.

#### Parameters

##### ratio

`number`

#### Returns

`void`
