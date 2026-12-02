---
title: "prepareNativeUpdate"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Wait for native staging before application shutdown."
displayPath: "Main/Platform/Updates"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Platform/Updates/variables/prepareNativeUpdate.md"
symbolKind: "Variable"
---
> `const` **prepareNativeUpdate**: () => `Promise`\<`void`\> = `implementation.prepareNativeUpdate`

Defined in: [src/Main/Platform/Updates.ts:26](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/Updates.ts#L26)

Wait for native staging before application shutdown.

Stage Squirrel before irreversible shutdown; other updaters finish staging during download.

## Returns

`Promise`\<`void`\>
