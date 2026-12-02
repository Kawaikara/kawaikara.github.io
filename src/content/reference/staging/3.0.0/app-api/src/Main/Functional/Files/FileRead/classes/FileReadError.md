---
title: "FileReadError"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "A deliberate read rejection; callers translate it into their domain's public error."
displayPath: "Main/Functional/Files/FileRead"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Files/FileRead/classes/FileReadError.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/Files/FileRead.ts:5](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Files/FileRead.ts#L5)

A deliberate read rejection; callers translate it into their domain's public error.

## Extends

- `Error`

## Constructors

### Constructor

> **new FileReadError**(`reason`): `FileReadError`

Defined in: [src/Main/Functional/Files/FileRead.ts:7](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Files/FileRead.ts#L7)

#### Parameters

##### reason

`"too-large"` \| `"unsafe-file"`

Whether the input is non-regular/linked or exceeds the caller's byte budget.

#### Returns

`FileReadError`

#### Overrides

`Error.constructor`

## Properties

### reason

> `readonly` **reason**: `"too-large"` \| `"unsafe-file"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;too-large&quot; | &quot;unsafe-file&quot;</code></span>

Defined in: [src/Main/Functional/Files/FileRead.ts:7](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Files/FileRead.ts#L7)

Whether the input is non-regular/linked or exceeds the caller's byte budget.
