---
title: "resolveDataRootSelection"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Validate a data location using native installer rules."
displayPath: "Main/Platform/Storage"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Platform/Storage/variables/resolveDataRootSelection.md"
symbolKind: "Variable"
---
> `const` **resolveDataRootSelection**: (`input`, `productName`, `executablePath`, `activeRoot`) => `string` = `implementation.resolveDataRootSelection`

Defined in: [src/Main/Platform/Storage.ts:20](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Platform/Storage.ts#L20)

Validate a data location using native installer rules.

Reject relocation when no native data-locator integration is available.

## Parameters

### input

`string`

### productName

`string`

### executablePath

`string`

### activeRoot

`string`

## Returns

`string`
