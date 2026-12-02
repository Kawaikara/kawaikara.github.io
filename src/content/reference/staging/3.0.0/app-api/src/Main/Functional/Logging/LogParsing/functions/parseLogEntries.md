---
title: "parseLogEntries()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Parses electron-log output and joins structured continuation lines."
displayPath: "Main/Functional/Logging/LogParsing"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Logging/LogParsing/functions/parseLogEntries.md"
symbolKind: "Function"
---
> **parseLogEntries**(`value`): `object`

Defined in: [src/Main/Functional/Logging/LogParsing.ts:50](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Logging/LogParsing.ts#L50)

Parses electron-log output and joins structured continuation lines.

## Parameters

### value

`string`

## Returns

### entries

> `readonly` **entries**: readonly [`ApplicationLogEntry`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogEntry/)[]

Retained entries in file order, including continuation lines.

### invalidMetadata

> `readonly` **invalidMetadata**: `boolean`

Whether a present metadata header was invalid.

### metadata?

> `readonly` `optional` **metadata?**: [`ApplicationLogMetadata`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogMetadata/)

Validated session metadata, absent for missing or rejected headers.

### truncated

> `readonly` **truncated**: `boolean`

Whether the result was truncated.
