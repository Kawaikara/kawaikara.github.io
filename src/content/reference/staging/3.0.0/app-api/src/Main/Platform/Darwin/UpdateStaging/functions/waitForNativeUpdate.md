---
title: "waitForNativeUpdate()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Waits for Squirrel's staging/signature verification without scheduling a quit."
displayPath: "Main/Platform/Darwin/UpdateStaging"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Platform/Darwin/UpdateStaging/functions/waitForNativeUpdate.md"
symbolKind: "Function"
---
> **waitForNativeUpdate**(`updater`, `start`, `timeoutMs?`): `Promise`\<`void`\>

Defined in: [src/Main/Platform/Darwin/UpdateStaging.ts:4](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/Darwin/UpdateStaging.ts#L4)

Waits for Squirrel's staging/signature verification without scheduling a quit.

## Parameters

### updater

`Pick`\<`EventEmitter`, `"once"` \| `"off"`\>

### start

() => `void`

### timeoutMs?

`number` = `120_000`

## Returns

`Promise`\<`void`\>
