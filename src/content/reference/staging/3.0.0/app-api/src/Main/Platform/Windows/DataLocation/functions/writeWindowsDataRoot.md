---
title: "writeWindowsDataRoot()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Atomically replaces only the bootstrap locator; never copies or removes profile contents."
displayPath: "Main/Platform/Windows/DataLocation"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Platform/Windows/DataLocation/functions/writeWindowsDataRoot.md"
symbolKind: "Function"
---
> **writeWindowsDataRoot**(`appData`, `appId`, `selected`, `activeRoot`, `executablePath`): `Promise`\<`void`\>

Defined in: [src/Main/Platform/Windows/DataLocation.ts:120](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/Windows/DataLocation.ts#L120)

Atomically replaces only the bootstrap locator; never copies or removes profile contents.

## Parameters

### appData

`string`

### appId

`string`

### selected

`string`

### activeRoot

`string`

### executablePath

`string`

## Returns

`Promise`\<`void`\>
