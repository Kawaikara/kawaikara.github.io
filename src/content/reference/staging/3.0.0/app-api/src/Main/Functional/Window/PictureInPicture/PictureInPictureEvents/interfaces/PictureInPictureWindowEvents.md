---
title: "PictureInPictureWindowEvents"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Lifecycle decisions supplied by the owner of the PiP session."
displayPath: "Main/Functional/Window/PictureInPicture/PictureInPictureEvents"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Window/PictureInPicture/PictureInPictureEvents/interfaces/PictureInPictureWindowEvents.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureEvents.ts:5](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureEvents.ts#L5)

Lifecycle decisions supplied by the owner of the PiP session.

## Methods

### blurred()

> **blurred**(): `void`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureEvents.ts:13](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureEvents.ts#L13)

Reasserts platform presentation after focus loss.

#### Returns

`void`

### closeBlocked()

> **closeBlocked**(): `void`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureEvents.ts:15](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureEvents.ts#L15)

Reports an ignored remote-document close request.

#### Returns

`void`

***

### closed()

> **closed**(): `void`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureEvents.ts:17](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureEvents.ts#L17)

Handles unexpected native destruction.

#### Returns

`void`

***

### isCurrent()

> **isCurrent**(): `boolean`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureEvents.ts:7](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureEvents.ts#L7)

Reports whether this session may still issue lifecycle requests.

#### Returns

`boolean`

***

### resized()

> **resized**(): `void`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureEvents.ts:11](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureEvents.ts#L11)

Updates retained content bounds.

#### Returns

`void`

***

### resizeStarted()

> **resizeStarted**(): `void`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureEvents.ts:9](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureEvents.ts#L9)

Interrupts automatic movement when native resizing starts.

#### Returns

`void`
