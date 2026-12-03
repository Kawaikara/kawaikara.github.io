---
title: "getLogDirectory()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Returns a validated application or external group log directory."
displayPath: "Main/Functional/Logging/LogRepository"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Logging/LogRepository/functions/getLogDirectory.md"
symbolKind: "Function"
---
> **getLogDirectory**(`state`, `repository`, `groupId?`): `Promise`\<`string`\>

Defined in: [src/Main/Functional/Logging/LogRepository.ts:242](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Logging/LogRepository.ts#L242)

Returns a validated application or external group log directory.

## Parameters

### state

[`LogRepositoryState`](/api/staging/3.0.0/app/Main/Functional/Logging/LogRepository/interfaces/LogRepositoryState/)

### repository

[`ApplicationLogRepository`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogRepository/)

### groupId?

`string`

## Returns

`Promise`\<`string`\>
