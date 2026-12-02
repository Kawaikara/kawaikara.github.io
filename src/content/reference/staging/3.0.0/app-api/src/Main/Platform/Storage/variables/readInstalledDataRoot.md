---
title: "readInstalledDataRoot"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Read an installed application data locator."
displayPath: "Main/Platform/Storage"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Platform/Storage/variables/readInstalledDataRoot.md"
symbolKind: "Variable"
---
> `const` **readInstalledDataRoot**: (`appData`, `appId`, `productName`, `executablePath`) => `string` \| `undefined` = `implementation.readInstalledDataRoot`

Defined in: [src/Main/Platform/Storage.ts:17](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/Storage.ts#L17)

Read an installed application data locator.

Standard profile locations do not use an installer-owned data locator.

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
