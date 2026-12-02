---
title: "KawaiLogArchiveError"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Represents a rejected or unsafe Kawai log archive."
displayPath: "Main/Functional/Logging/LogArchive"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Logging/LogArchive/classes/KawaiLogArchiveError.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/Logging/LogArchive.ts:99](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Logging/LogArchive.ts#L99)

Represents a rejected or unsafe Kawai log archive.

## Extends

- `Error`

## Constructors

### Constructor

> **new KawaiLogArchiveError**(`code`): `KawaiLogArchiveError`

Defined in: [src/Main/Functional/Logging/LogArchive.ts:101](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Logging/LogArchive.ts#L101)

Creates the error.

#### Parameters

##### code

[`KawaiLogArchiveErrorCode`](/api/staging/3.0.0/app/Main/Functional/Logging/LogArchive/type-aliases/KawaiLogArchiveErrorCode/)

The validation error code value.

#### Returns

`KawaiLogArchiveError`

#### Overrides

`Error.constructor`

## Properties

### code

> `readonly` **code**: [`KawaiLogArchiveErrorCode`](/api/staging/3.0.0/app/Main/Functional/Logging/LogArchive/type-aliases/KawaiLogArchiveErrorCode/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Logging/LogArchive/type-aliases/KawaiLogArchiveErrorCode/"><code>KawaiLogArchiveErrorCode</code></a></span>

Defined in: [src/Main/Functional/Logging/LogArchive.ts:103](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Logging/LogArchive.ts#L103)

The validation error code value.
