---
title: "writeInstalledDataRoot"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Persist the next-launch data locator."
displayPath: "Main/Platform/Storage"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Platform/Storage/variables/writeInstalledDataRoot.md"
symbolKind: "Variable"
---
> `const` **writeInstalledDataRoot**: (`appData`, `appId`, `selected`, `activeRoot`, `executablePath`) => `Promise`\<`void`\> = `implementation.writeInstalledDataRoot`

Defined in: [src/Main/Platform/Storage.ts:23](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Platform/Storage.ts#L23)

Persist the next-launch data locator.

Reject persistence without creating or moving profile data.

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
