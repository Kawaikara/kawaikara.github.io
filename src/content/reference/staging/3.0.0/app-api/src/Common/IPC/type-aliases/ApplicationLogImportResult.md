---
title: "ApplicationLogImportResult"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the external log import result."
displayPath: "Common/IPC"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Common/IPC/type-aliases/ApplicationLogImportResult.md"
symbolKind: "Type Alias"
---
> **ApplicationLogImportResult** = \{ `status`: `"cancelled"`; \} \| \{ `group?`: [`ApplicationLogGroupSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogGroupSummary/); `imported`: readonly [`ApplicationLogFileSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileSummary/)[]; `rejected`: readonly [`ApplicationLogImportFailure`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogImportFailure/)[]; `status`: `"completed"`; \}

Defined in: [src/Common/IPC.ts:1189](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/IPC.ts#L1189)

Describes the external log import result.

## Union Members

### Type Literal

\{ `status`: `"cancelled"`; \}

#### status

> `readonly` **status**: `"cancelled"`

The status value.

### Type Literal

\{ `group?`: [`ApplicationLogGroupSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogGroupSummary/); `imported`: readonly [`ApplicationLogFileSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileSummary/)[]; `rejected`: readonly [`ApplicationLogImportFailure`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogImportFailure/)[]; `status`: `"completed"`; \}

#### group?

> `readonly` `optional` **group?**: [`ApplicationLogGroupSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogGroupSummary/)

The created external log group value.

#### imported

> `readonly` **imported**: readonly [`ApplicationLogFileSummary`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogFileSummary/)[]

The safely imported log file values.

#### rejected

> `readonly` **rejected**: readonly [`ApplicationLogImportFailure`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogImportFailure/)[]

The rejected log file values.

#### status

> `readonly` **status**: `"completed"`

The status value.
