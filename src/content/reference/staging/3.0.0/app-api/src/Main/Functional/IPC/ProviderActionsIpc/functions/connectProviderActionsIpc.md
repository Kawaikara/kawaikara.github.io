---
title: "connectProviderActionsIpc()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Routes source actions to their owning Provider without selecting an external app."
displayPath: "Main/Functional/IPC/ProviderActionsIpc"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/IPC/ProviderActionsIpc/functions/connectProviderActionsIpc.md"
symbolKind: "Function"
---
> **connectProviderActionsIpc**(`__namedParameters`): [`DisposeIpc`](/api/staging/3.0.0/app/Main/Functional/IPC/IpcBindings/type-aliases/DisposeIpc/)

Defined in: [src/Main/Functional/IPC/ProviderActionsIpc.ts:10](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/IPC/ProviderActionsIpc.ts#L10)

Routes source actions to their owning Provider without selecting an external app.

## Parameters

### \_\_namedParameters

#### sites

[`ProviderManager`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/)

Provider ownership, validation and action dispatch.

#### viewerRuntime

`Pick`\<[`ViewerRuntime`](/api/staging/3.0.0/app/Main/Functional/Viewer/ViewerRuntime/interfaces/ViewerRuntime/), `"viewer"`\>

Missing-app presentation owner.

## Returns

[`DisposeIpc`](/api/staging/3.0.0/app/Main/Functional/IPC/IpcBindings/type-aliases/DisposeIpc/)
