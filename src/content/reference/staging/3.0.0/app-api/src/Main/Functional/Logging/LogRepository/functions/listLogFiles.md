---
title: "listLogFiles()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Lists one log repository or external group with the active session first."
displayPath: "Main/Functional/Logging/LogRepository"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Logging/LogRepository/functions/listLogFiles.md"
symbolKind: "Function"
---
> **listLogFiles**(`state`, `repository`, `groupId?`): `Promise`\<[`ApplicationLogFileSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileSummary/)[]\>

Defined in: [src/Main/Functional/Logging/LogRepository.ts:124](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Logging/LogRepository.ts#L124)

Lists one log repository or external group with the active session first.

## Parameters

### state

[`LogRepositoryState`](/api/staging/3.0.0/app/Main/Functional/Logging/LogRepository/interfaces/LogRepositoryState/)

### repository

[`ApplicationLogRepository`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogRepository/)

### groupId?

`string`

## Returns

`Promise`\<[`ApplicationLogFileSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileSummary/)[]\>
