---
title: "bindPictureInPictureWindowEvents()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/Window/PictureInPicture/PictureInPictureEvents.ts:32"
displayPath: "Main/Functional/Window/PictureInPicture/PictureInPictureEvents"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Window/PictureInPicture/PictureInPictureEvents/functions/bindPictureInPictureWindowEvents.md"
symbolKind: "Function"
---
> **bindPictureInPictureWindowEvents**(`state`, `events`): () => `void`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureEvents.ts:32](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Window/PictureInPicture/PictureInPictureEvents.ts#L32)

Connects native PiP events to the current session's lifecycle operations.

## Parameters

### state

[`UnifiedPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/UnifiedPictureInPictureState/)

Session owning the native PiP window and its keyboard listener.

### events

[`PictureInPictureWindowEvents`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureEvents/interfaces/PictureInPictureWindowEvents/)

Owner callbacks; isCurrent is checked before handling close/destruction requests.

## Returns

An idempotent disposer for this connection's native-window and input listeners.

() => `void`

## Throws

If listener installation fails; earlier registrations from this call are rolled back.

## Remarks

An active page-originated close request is prevented. Native destruction
removes window listeners, while renderer destruction removes input listeners. The
session owner must also call the returned disposer on exit and failed entry.
Unrelated subscriptions are preserved.
