---
title: "readJsonFile()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Reads JSON without trusting its shape or suppressing filesystem/parse failures."
displayPath: "Main/Functional/Files/JsonFile"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Files/JsonFile/functions/readJsonFile.md"
symbolKind: "Function"
---
> **readJsonFile**(`filePath`, `options?`): `Promise`\<`unknown`\>

Defined in: [src/Main/Functional/Files/JsonFile.ts:9](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Files/JsonFile.ts#L9)

Reads JSON without trusting its shape or suppressing filesystem/parse failures.

## Parameters

### filePath

`string`

App-owned or feature-validated path.

### options?

[`FileReadOptions`](/api/staging/3.0.0/app/Main/Functional/Files/FileRead/interfaces/FileReadOptions/)

Optional read budget and final-component symlink policy.

## Returns

`Promise`\<`unknown`\>

Unknown data; the owning manifest, log or settings validator must validate the schema.
