---
title: "writeImportedLog()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Writes one sanitized imported log into a new external group."
displayPath: "Main/Functional/Logging/LogRepository"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Logging/LogRepository/functions/writeImportedLog.md"
symbolKind: "Function"
---
> **writeImportedLog**(`directory`, `groupId`, `originalName`, `contents`): `Promise`\<[`ApplicationLogFileSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileSummary/)\>

Defined in: [src/Main/Functional/Logging/LogRepository.ts:422](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Logging/LogRepository.ts#L422)

Writes one sanitized imported log into a new external group.

## Parameters

### directory

`string`

### groupId

`string`

### originalName

`string`

### contents

`string`

## Returns

`Promise`\<[`ApplicationLogFileSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileSummary/)\>
