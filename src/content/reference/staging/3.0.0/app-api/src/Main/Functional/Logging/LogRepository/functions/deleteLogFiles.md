---
title: "deleteLogFiles()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Deletes validated inactive files; active or invalid references are reported as skipped."
displayPath: "Main/Functional/Logging/LogRepository"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Logging/LogRepository/functions/deleteLogFiles.md"
symbolKind: "Function"
---
> **deleteLogFiles**(`state`, `references`): `Promise`\<[`ApplicationLogDeleteResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogDeleteResult/)\>

Defined in: [src/Main/Functional/Logging/LogRepository.ts:278](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Logging/LogRepository.ts#L278)

Deletes validated inactive files; active or invalid references are reported as skipped.

## Parameters

### state

[`LogRepositoryState`](/api/staging/3.0.0/app/Main/Functional/Logging/LogRepository/interfaces/LogRepositoryState/)

Session repository whose active file must be retained.

### references

readonly [`ApplicationLogFileReference`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileReference/)[]

Renderer-supplied references, deduplicated and validated before each removal.

## Returns

`Promise`\<[`ApplicationLogDeleteResult`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogDeleteResult/)\>

Deleted count and references that were not removed.
