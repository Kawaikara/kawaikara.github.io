---
title: "attachVideoPictureInPictureDrag()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Binds local PiP input focus and pointer dragging for the retained video view. Uses explicit pointer release, avoiding macOS's continuous native moved event. The returned disposer releases focus repair, pointer listeners and alignment."
displayPath: "Main/Functional/Window/PictureInPicture/PictureInPictureAlignment"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Window/PictureInPicture/PictureInPictureAlignment/functions/attachVideoPictureInPictureDrag.md"
symbolKind: "Function"
---
> **attachVideoPictureInPictureDrag**(`window`, `contents`, `enabled`): () => `void`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureAlignment.ts:114](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureAlignment.ts#L114)

Binds local PiP input focus and pointer dragging for the retained video view.
Uses explicit pointer release, avoiding macOS's continuous native moved event.
The returned disposer releases focus repair, pointer listeners and alignment.

## Parameters

### window

`BrowserWindow`

### contents

`WebContents`

### enabled

() => `boolean`

## Returns

() => `void`
