---
title: "ApplicationLogExportResult"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the application log export result."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Common/IPC/type-aliases/ApplicationLogExportResult.md"
symbolKind: "Type Alias"
---
> **ApplicationLogExportResult** = \{ `status`: `"cancelled"`; \} \| \{ `path`: `string`; `status`: `"exported"`; \}

Defined in: [src/Common/IPC.ts:1135](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Common/IPC.ts#L1135)

Describes the application log export result.

## Union Members

### Type Literal

\{ `status`: `"cancelled"`; \}

#### status

> `readonly` **status**: `"cancelled"`

The status value.

### Type Literal

\{ `path`: `string`; `status`: `"exported"`; \}

#### path

> `readonly` **path**: `string`

The exported file path value.

#### status

> `readonly` **status**: `"exported"`

The status value.
