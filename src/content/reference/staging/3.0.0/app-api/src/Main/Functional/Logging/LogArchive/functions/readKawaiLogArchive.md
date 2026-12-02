---
title: "readKawaiLogArchive()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Reads and validates a Kawai log archive without trusting ZIP contents."
displayPath: "Main/Functional/Logging/LogArchive"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Logging/LogArchive/functions/readKawaiLogArchive.md"
symbolKind: "Function"
---
> **readKawaiLogArchive**(`archivePath`, `temporaryRoot`): `Promise`\<[`KawaiLogArchiveContents`](/api/staging/3.0.0/app/Main/Functional/Logging/LogArchive/interfaces/KawaiLogArchiveContents/)\>

Defined in: [src/Main/Functional/Logging/LogArchive.ts:177](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Logging/LogArchive.ts#L177)

Reads and validates a Kawai log archive without trusting ZIP contents.

## Parameters

### archivePath

`string`

### temporaryRoot

`string`

## Returns

`Promise`\<[`KawaiLogArchiveContents`](/api/staging/3.0.0/app/Main/Functional/Logging/LogArchive/interfaces/KawaiLogArchiveContents/)\>
