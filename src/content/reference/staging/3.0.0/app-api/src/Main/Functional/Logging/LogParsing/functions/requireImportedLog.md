---
title: "requireImportedLog()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Requires one parsed imported log to use the bounded log schema."
displayPath: "Main/Functional/Logging/LogParsing"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Logging/LogParsing/functions/requireImportedLog.md"
symbolKind: "Function"
---
> **requireImportedLog**(`contents`): `object`

Defined in: [src/Main/Functional/Logging/LogParsing.ts:299](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Logging/LogParsing.ts#L299)

Requires one parsed imported log to use the bounded log schema.

## Parameters

### contents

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
