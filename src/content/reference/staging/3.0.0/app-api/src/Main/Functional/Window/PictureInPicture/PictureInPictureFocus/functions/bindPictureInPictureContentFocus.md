---
title: "bindPictureInPictureContentFocus()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/Window/PictureInPicture/PictureInPictureFocus.ts:13"
displayPath: "Main/Functional/Window/PictureInPicture/PictureInPictureFocus"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Window/PictureInPicture/PictureInPictureFocus/functions/bindPictureInPictureContentFocus.md"
symbolKind: "Function"
---
> **bindPictureInPictureContentFocus**(`window`, `contents`, `isCurrent`): () => `void`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureFocus.ts:13](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Window/PictureInPicture/PictureInPictureFocus.ts#L13)

Routes an already active PiP host's input to its retained media view.

## Parameters

### window

`BrowserWindow`

Native PiP host; activation remains under user/platform control.

### contents

`WebContents`

Retained site or local-video content attached beneath this host.

### isCurrent

() => `boolean`

Whether this PiP session still owns the view.

## Returns

Idempotent disposer, also called when either owner is destroyed.

() => `void`

## Remarks

Repairs focus after native activation settles, including activation of the
host's otherwise empty WebContents. Never calls window.focus/show or activates the app.
Deferred work rechecks visibility, native focus, session ownership and view attachment.
