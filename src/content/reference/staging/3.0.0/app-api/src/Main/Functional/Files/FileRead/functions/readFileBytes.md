---
title: "readFileBytes()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Reads a regular file through one descriptor and closes it on success or failure."
displayPath: "Main/Functional/Files/FileRead"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Files/FileRead/functions/readFileBytes.md"
symbolKind: "Function"
---
> **readFileBytes**(`filePath`, `options?`): `Promise`\<`Buffer`\<`ArrayBufferLike`\>\>

Defined in: [src/Main/Functional/Files/FileRead.ts:27](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Files/FileRead.ts#L27)

Reads a regular file through one descriptor and closes it on success or failure.

## Parameters

### filePath

`string`

Path already selected or validated by the owning feature.

### options?

[`FileReadOptions`](/api/staging/3.0.0/app/Main/Functional/Files/FileRead/interfaces/FileReadOptions/) = `{}`

Explicit size/link policy; links remain allowed for existing manifest loading behavior.

## Returns

`Promise`\<`Buffer`\<`ArrayBufferLike`\>\>

File bytes, without decoding or schema interpretation.

## Throws

FileReadError for non-regular files and size violations; OS errors propagate unchanged.
