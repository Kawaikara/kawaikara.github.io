---
title: "readWindowsDataRoot()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Reads the per-user NSIS locator; never falls back silently from a broken selected profile."
displayPath: "Main/Platform/Windows/DataLocation"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Platform/Windows/DataLocation/functions/readWindowsDataRoot.md"
symbolKind: "Function"
---
> **readWindowsDataRoot**(`appData`, `appId`, `productName`, `executablePath`): `string` \| `undefined`

Defined in: [src/Main/Platform/Windows/DataLocation.ts:10](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/Windows/DataLocation.ts#L10)

Reads the per-user NSIS locator; never falls back silently from a broken selected profile.

## Parameters

### appData

`string`

### appId

`string`

### productName

`string`

### executablePath

`string`

## Returns

`string` \| `undefined`
