---
title: "importFiles()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Imports raw logs and verified archives into a newly allocated external group."
displayPath: "Main/Functional/Logging/LogTransfer"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Logging/LogTransfer/functions/importFiles.md"
symbolKind: "Function"
---
> **importFiles**(`state`, `filePaths`, `alias`): `Promise`\<[`ApplicationLogImportResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogImportResult/)\>

Defined in: [src/Main/Functional/Logging/LogTransfer.ts:148](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Logging/LogTransfer.ts#L148)

Imports raw logs and verified archives into a newly allocated external group.

## Parameters

### state

[`LogRepositoryState`](/api/staging/3.0.0/app/Main/Functional/Logging/LogRepository/interfaces/LogRepositoryState/)

Repository root owned by the logging session.

### filePaths

readonly `string`[]

Trusted native-picker paths after the manager consumes its one-use token.

### alias

`string`

User-visible group name; normalized and bounded before storage.

## Returns

`Promise`\<[`ApplicationLogImportResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogImportResult/)\>

Imported files and per-input failures; one bad input does not discard valid inputs.
