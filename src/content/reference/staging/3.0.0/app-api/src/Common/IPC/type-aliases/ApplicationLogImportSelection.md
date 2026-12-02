---
title: "ApplicationLogImportSelection"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes a pending external log file selection."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Common/IPC/type-aliases/ApplicationLogImportSelection.md"
symbolKind: "Type Alias"
---
> **ApplicationLogImportSelection** = \{ `status`: `"cancelled"`; \} \| \{ `inputCount`: `number`; `status`: `"ready"`; `suggestedAlias?`: `string`; `token`: `string`; \}

Defined in: [src/Common/IPC.ts:1172](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Common/IPC.ts#L1172)

Describes a pending external log file selection.

## Union Members

### Type Literal

\{ `status`: `"cancelled"`; \}

#### status

> `readonly` **status**: `"cancelled"`

The status value.

### Type Literal

\{ `inputCount`: `number`; `status`: `"ready"`; `suggestedAlias?`: `string`; `token`: `string`; \}

#### inputCount

> `readonly` **inputCount**: `number`

The number of selected input files.

#### status

> `readonly` **status**: `"ready"`

The status value.

#### suggestedAlias?

> `readonly` `optional` **suggestedAlias?**: `string`

The suggested alias recovered from an archive, when available.

#### token

> `readonly` **token**: `string`

The opaque pending import token value.
