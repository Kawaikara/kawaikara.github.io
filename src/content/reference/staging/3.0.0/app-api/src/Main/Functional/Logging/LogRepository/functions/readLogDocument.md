---
title: "readLogDocument()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Reads one validated log without scanning application siblings; caches only unchanged file identities."
displayPath: "Main/Functional/Logging/LogRepository"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Logging/LogRepository/functions/readLogDocument.md"
symbolKind: "Function"
---
> **readLogDocument**(`state`, `repository`, `fileName`, `groupId?`): `Promise`\<[`ApplicationLogDocument`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogDocument/)\>

Defined in: [src/Main/Functional/Logging/LogRepository.ts:159](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Logging/LogRepository.ts#L159)

Reads one validated log without scanning application siblings; caches only unchanged file identities.

## Parameters

### state

[`LogRepositoryState`](/api/staging/3.0.0/app/Main/Functional/Logging/LogRepository/interfaces/LogRepositoryState/)

Session-owned root, active file name and last-document cache.

### repository

[`ApplicationLogRepository`](/api/staging/3.0.0/app/Common/IPC/type-aliases/ApplicationLogRepository/)

Application logs or the isolated external-import repository.

### fileName

`string`

Basename ending in `.log`; paths and symbolic links are rejected.

### groupId?

`string`

Required external group, validated against stored metadata.

## Returns

`Promise`\<[`ApplicationLogDocument`](/api/staging/3.0.0/app/Common/IPC/interfaces/ApplicationLogDocument/)\>

Parsed and bounded viewer entries; unchanged files retain object identity.
