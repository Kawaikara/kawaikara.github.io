---
title: "initializeLogTransport()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Configures electron-log once for this process and creates the exclusive session file."
displayPath: "Main/Functional/Logging/LogTransport"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Logging/LogTransport/functions/initializeLogTransport.md"
symbolKind: "Function"
---
> **initializeLogTransport**(`logFilePath`, `logFileName`, `metadata`, `isSourceEnabled`): `void`

Defined in: [src/Main/Functional/Logging/LogTransport.ts:27](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Logging/LogTransport.ts#L27)

Configures electron-log once for this process and creates the exclusive session file.

## Parameters

### logFilePath

`string`

App-owned destination; an existing file is never overwritten.

### logFileName

`string`

Session file name used by rotation.

### metadata

[`ApplicationLogMetadata`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogMetadata/)

Trusted metadata written before the first entry.

### isSourceEnabled

(`scope?`) => `boolean`

Dynamic source policy read at emission time.

## Returns

`void`
