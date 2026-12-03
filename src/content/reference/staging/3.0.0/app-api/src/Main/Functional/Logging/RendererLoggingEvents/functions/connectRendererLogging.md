---
title: "connectRendererLogging()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Registers renderer console and responsiveness diagnostics without retaining a manager."
displayPath: "Main/Functional/Logging/RendererLoggingEvents"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Logging/RendererLoggingEvents/functions/connectRendererLogging.md"
symbolKind: "Function"
---
> **connectRendererLogging**(`getLogger`, `webContents`, `source`, `includeMessage?`, `location?`): () => `void`

Defined in: [src/Main/Functional/Logging/RendererLoggingEvents.ts:16](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Logging/RendererLoggingEvents.ts#L16)

Registers renderer console and responsiveness diagnostics without retaining a manager.

## Parameters

### getLogger

(`source`, `location?`) => `LogFunctions`

Factory that applies source and location policy.

### webContents

`WebContents`

Renderer whose lifetime bounds these subscriptions.

### source

`"application"` \| `"externalApps"` \| `"electron"` \| `"updates"` \| `"bundleDevelopment"` \| `"windowManager"` \| `"ipcManager"` \| `"pictureInPicture"` \| `"rendererViewer"` \| `"rendererOverlay"` \| `"rendererVideo"` \| `"rendererPictureInPicture"` \| `"rendererSite"`

Registered application log source.

### includeMessage?

(`message`) => `boolean`

Optional console filter, evaluated before a message is logged.

### location?

`string`

Base call location; console filenames are appended.

## Returns

Idempotent disposer, also invoked on renderer destruction.

() => `void`
