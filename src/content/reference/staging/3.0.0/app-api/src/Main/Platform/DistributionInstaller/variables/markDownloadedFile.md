---
title: "markDownloadedFile"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Records download provenance while retaining the OS's normal security checks."
displayPath: "Main/Platform/DistributionInstaller"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Platform/DistributionInstaller/variables/markDownloadedFile.md"
symbolKind: "Variable"
---
> `const` **markDownloadedFile**: (`_file`, `_source`) => `Promise`\<`void`\> = `implementation.markDownloadedFile`

Defined in: [src/Main/Platform/DistributionInstaller.ts:16](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Platform/DistributionInstaller.ts#L16)

Records download provenance while retaining the OS's normal security checks.

Linux downloads are saved as non-executable files and are never launched automatically.

## Parameters

### \_file

`string`

### \_source

`string`

## Returns

`Promise`\<`void`\>
