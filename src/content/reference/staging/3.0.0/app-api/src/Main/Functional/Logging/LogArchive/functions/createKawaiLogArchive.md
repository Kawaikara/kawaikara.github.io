---
title: "createKawaiLogArchive()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Creates a verified Kawai log ZIP archive at the selected path."
displayPath: "Main/Functional/Logging/LogArchive"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Logging/LogArchive/functions/createKawaiLogArchive.md"
symbolKind: "Function"
---
> **createKawaiLogArchive**(`destinationPath`, `alias`, `creator`, `sources`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Logging/LogArchive.ts:111](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Logging/LogArchive.ts#L111)

Creates a verified Kawai log ZIP archive at the selected path.

## Parameters

### destinationPath

`string`

### alias

`string`

### creator

[`KawaiLogArchiveCreator`](/api/staging/3.0.0/app/Main/Functional/Logging/LogArchive/interfaces/KawaiLogArchiveCreator/)

### sources

readonly [`KawaiLogArchiveSource`](/api/staging/3.0.0/app/Main/Functional/Logging/LogArchive/interfaces/KawaiLogArchiveSource/)[]

## Returns

`Promise`\<`void`\>
