---
title: "createViewerRuntime()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Constructs feature owners and connects their narrow capabilities for one application runtime."
displayPath: "Main/Functional/Viewer/ViewerRuntime"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Viewer/ViewerRuntime/functions/createViewerRuntime.md"
symbolKind: "Function"
---
> **createViewerRuntime**(`externalBrowser`, `createPictureInPicture`, `logging`): [`ViewerRuntime`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/)

Defined in: [src/Main/Functional/Viewer/ViewerRuntime.ts:43](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Viewer/ViewerRuntime.ts#L43)

Constructs feature owners and connects their narrow capabilities for one application runtime.

## Parameters

### externalBrowser

[`ExternalBrowserManager`](/api/staging/3.0.0/app/Main/Manager/ExternalBrowserManager/classes/ExternalBrowserManager/)

Application-owned external-login/browser service shared by site hosting.

### createPictureInPicture

[`PictureInPictureManagerFactory`](/api/staging/3.0.0/app/Main/Functional/Window/WindowRuntime/type-aliases/PictureInPictureManagerFactory/)

Factory for the existing Provider PiP implementation.

### logging

[`LoggingManager`](/api/staging/3.0.0/app/Main/Manager/LoggingManager/classes/LoggingManager/)

Application logging service used by native and renderer owners.

## Returns

[`ViewerRuntime`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/)

Named window, presentation, site, video, PiP, input, diagnostics and lifecycle owners.

## Remarks

Does not open the main viewer window; startup calls viewer.createWindows()
after applying preferences. Call lifecycle.beginViewerShutdown() before asynchronous
application teardown and await lifecycle.dispose() to release viewer resources.
The caller retains ownership of the supplied application services.
