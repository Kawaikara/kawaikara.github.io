---
title: "createPictureInPictureWindow()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Functional/Window/PictureInPicture/PictureInPictureWindow.ts:23"
displayPath: "Main/Functional/Window/PictureInPicture/PictureInPictureWindow"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Window/PictureInPicture/PictureInPictureWindow/functions/createPictureInPictureWindow.md"
symbolKind: "Function"
---
> **createPictureInPictureWindow**(`bounds`, `aspectRatio`, `locale`, `logging`): `BrowserWindow`

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureWindow.ts:23](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Functional/Window/PictureInPicture/PictureInPictureWindow.ts#L23)

Creates and configures a hidden native host for a unified PiP session.

## Parameters

### bounds

`Rectangle`

Initial native window rectangle in Electron device-independent pixels.

### aspectRatio

`number` \| `undefined`

Optional width/height ratio; only finite positive values are applied.

### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

Application locale used for the window title; system uses Electron's locale.

### logging

`Pick`\<[`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/), `"attachRenderer"`\>

Service that attaches renderer logging to the new host.

## Returns

`BrowserWindow`

A hidden, frameless, always-on-top BrowserWindow with the platform PiP policy applied.

## Remarks

The caller owns media attachment, showing the window, event subscriptions
and eventual destruction. This function does not create a Provider media session.
