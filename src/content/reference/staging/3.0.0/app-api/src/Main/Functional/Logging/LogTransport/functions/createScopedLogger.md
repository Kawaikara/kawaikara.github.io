---
title: "createScopedLogger()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Returns a logger registered for an application class or call location."
displayPath: "Main/Functional/Logging/LogTransport"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Logging/LogTransport/functions/createScopedLogger.md"
symbolKind: "Function"
---
> **createScopedLogger**(`source`, `location?`): `LogFunctions`

Defined in: [src/Main/Functional/Logging/LogTransport.ts:72](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Logging/LogTransport.ts#L72)

Returns a logger registered for an application class or call location.

## Parameters

### source

`"application"` \| `"externalApps"` \| `"electron"` \| `"updates"` \| `"bundleDevelopment"` \| `"windowManager"` \| `"ipcManager"` \| `"pictureInPicture"` \| `"rendererViewer"` \| `"rendererOverlay"` \| `"rendererVideo"` \| `"rendererPictureInPicture"` \| `"rendererSite"`

### location?

`string`

## Returns

`LogFunctions`
