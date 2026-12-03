---
title: "handlePictureInPicturePointerInput()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Interprets PiP pointer gestures as control actions, window dragging and deferred resizing."
displayPath: "Main/Functional/Window/PictureInPicture/PictureInPictureInput"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Window/PictureInPicture/PictureInPictureInput/functions/handlePictureInPicturePointerInput.md"
symbolKind: "Function"
---
> **handlePictureInPicturePointerInput**(`state`, `input`, `actions`): `void`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureInput.ts:44](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureInput.ts#L44)

Interprets PiP pointer gestures as control actions, window dragging and deferred resizing.

## Parameters

### state

[`UnifiedPictureInPictureState`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/UnifiedPictureInPictureState/)

Mutable session state containing the native window, control visibility,
drag position and pending aspect-ratio information.

### input

`InputEvent`

Native mouse input; unsupported events and closing/destroyed sessions are ignored.

### actions

[`PictureInPicturePointerActions`](/api/staging/3.0.0/app/Main/Functional/Window/PictureInPicture/PictureInPictureInput/interfaces/PictureInPicturePointerActions/)

Semantic callbacks for playback/restore and interruption/resumption of resizing.

## Returns

`void`

## Remarks

Uses WebContents-relative coordinates for control hit testing and global
coordinates for dragging. Mutates drag/deferred-resize state and may move the native
window. Permission and active-session checks for actions remain with the owner.
