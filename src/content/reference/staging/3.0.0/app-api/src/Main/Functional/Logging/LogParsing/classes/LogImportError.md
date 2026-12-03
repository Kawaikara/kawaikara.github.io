---
title: "LogImportError"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Represents a deliberate external log import rejection."
displayPath: "Main/Functional/Logging/LogParsing"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Logging/LogParsing/classes/LogImportError.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/Logging/LogParsing.ts:283](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Logging/LogParsing.ts#L283)

Represents a deliberate external log import rejection.

## Extends

- `Error`

## Constructors

### Constructor

> **new LogImportError**(`reason`): `LogImportError`

Defined in: [src/Main/Functional/Logging/LogParsing.ts:285](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Logging/LogParsing.ts#L285)

Creates an instance of LogImportError.

#### Parameters

##### reason

[`ApplicationLogImportFailureReason`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogImportFailureReason/)

Stable rejection reason reported to the import UI.

#### Returns

`LogImportError`

#### Overrides

`Error.constructor`

## Properties

### reason

> `readonly` **reason**: [`ApplicationLogImportFailureReason`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogImportFailureReason/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogImportFailureReason/"><code>ApplicationLogImportFailureReason</code></a></span>

Defined in: [src/Main/Functional/Logging/LogParsing.ts:287](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Logging/LogParsing.ts#L287)

Stable rejection reason reported to the import UI.
