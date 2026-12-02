---
title: "requireLogFile()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Resolves a renderer-provided file name to an existing log summary."
displayPath: "Main/Functional/Logging/LogRepository"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Logging/LogRepository/functions/requireLogFile.md"
symbolKind: "Function"
---
> **requireLogFile**(`state`, `repository`, `fileName`, `groupId?`): `Promise`\<[`ApplicationLogFileSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileSummary/)\>

Defined in: [src/Main/Functional/Logging/LogRepository.ts:200](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Logging/LogRepository.ts#L200)

Resolves a renderer-provided file name to an existing log summary.

## Parameters

### state

[`LogRepositoryState`](/api/staging/3.0.0/app/Main/Functional/Logging/LogRepository/interfaces/LogRepositoryState/)

### repository

[`ApplicationLogRepository`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogRepository/)

### fileName

`string`

### groupId?

`string`

## Returns

`Promise`\<[`ApplicationLogFileSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileSummary/)\>
