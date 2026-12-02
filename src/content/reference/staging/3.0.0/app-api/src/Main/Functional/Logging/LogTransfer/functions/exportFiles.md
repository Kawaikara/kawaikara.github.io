---
title: "exportFiles()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Exports selected validated logs through a localized native save dialog."
displayPath: "Main/Functional/Logging/LogTransfer"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Logging/LogTransfer/functions/exportFiles.md"
symbolKind: "Function"
---
> **exportFiles**(`state`, `metadata`, `deviceId`, `references`, `locale?`): `Promise`\<[`ApplicationLogExportResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogExportResult/)\>

Defined in: [src/Main/Functional/Logging/LogTransfer.ts:56](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Logging/LogTransfer.ts#L56)

Exports selected validated logs through a localized native save dialog.

## Parameters

### state

[`LogRepositoryState`](/api/staging/3.0.0/app/Main/Functional/Logging/LogRepository/interfaces/LogRepositoryState/)

Repository root and active-session file identity.

### metadata

[`ApplicationLogMetadata`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogMetadata/)

Trusted session metadata included in the portable archive.

### deviceId

`string`

Persistent installation identity of the exporting application.

### references

readonly [`ApplicationLogFileReference`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileReference/)[]

One to 128 distinct file references, validated before reading.

### locale?

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/) = `'system'`

Locale used for the native dialog label.

## Returns

`Promise`\<[`ApplicationLogExportResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogExportResult/)\>

Cancellation or the completed archive path; write failures propagate.
