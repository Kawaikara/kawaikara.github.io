---
title: "createPictureInPictureInputListener()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/Window/PictureInPicture/PictureInPictureInput.ts:134"
displayPath: "Main/Functional/Window/PictureInPicture/PictureInPictureInput"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Window/PictureInPicture/PictureInPictureInput/functions/createPictureInPictureInputListener.md"
symbolKind: "Function"
---
> **createPictureInPictureInputListener**(`restore`, `togglePlayback?`): (`event`, `input`) => `void`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureInput.ts:134](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Window/PictureInPicture/PictureInPictureInput.ts#L134)

Creates the native PiP keyboard adapter without subscribing it to a renderer.

## Parameters

### restore

() => `void`

Requests restoration of the main viewer for an unmodified Escape key-down.

### togglePlayback?

() => `void`

Toggles the active PiP video without depending on site keyboard handlers.

## Returns

A before-input-event listener that consumes Tab, plain Space and eligible Escape events.

(`event`, `input`) => `void`

## Remarks

Repeated, composing or modified Escape events do not restore the viewer.
The caller owns listener registration, removal and the session validity check.
