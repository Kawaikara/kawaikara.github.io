---
title: "registerIpcBindings()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Registers one feature atomically and returns an idempotent cleanup function."
displayPath: "Main/Functional/IPC/IpcBindings"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/IPC/IpcBindings/functions/registerIpcBindings.md"
symbolKind: "Function"
---
> **registerIpcBindings**(`register`): [`DisposeIpc`](/api/staging/3.0.0/app/Main/Functional/IPC/IpcBindings/type-aliases/DisposeIpc/)

Defined in: [src/Main/Functional/IPC/IpcBindings.ts:35](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/IPC/IpcBindings.ts#L35)

Registers one feature atomically and returns an idempotent cleanup function.

## Parameters

### register

(`ipc`) => `void`

## Returns

[`DisposeIpc`](/api/staging/3.0.0/app/Main/Functional/IPC/IpcBindings/type-aliases/DisposeIpc/)
