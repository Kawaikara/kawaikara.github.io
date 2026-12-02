---
title: "requireImportCapacity()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Requires one import batch to remain within its aggregate disk limits."
displayPath: "Main/Functional/Logging/LogParsing"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Logging/LogParsing/functions/requireImportCapacity.md"
symbolKind: "Function"
---
> **requireImportCapacity**(`importedCount`, `importedByteCount`, `incomingLogs`): `number`

Defined in: [src/Main/Functional/Logging/LogParsing.ts:310](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Logging/LogParsing.ts#L310)

Requires one import batch to remain within its aggregate disk limits.

## Parameters

### importedCount

`number`

### importedByteCount

`number`

### incomingLogs

readonly `string`[]

## Returns

`number`
