---
title: "openDefaultVideoAppSettings"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Open OS-owned consent settings for this installed application."
displayPath: "Main/Platform/DefaultVideoApp"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Platform/DefaultVideoApp/variables/openDefaultVideoAppSettings.md"
symbolKind: "Variable"
---
> `const` **openDefaultVideoAppSettings**: () => `Promise`\<`void`\> = `implementation.openDefaultVideoAppSettings`

Defined in: [src/Main/Platform/DefaultVideoApp.ts:21](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Platform/DefaultVideoApp.ts#L21)

Open OS-owned consent settings for this installed application.

Reject unavailable settings without opening another application.

## Returns

`Promise`\<`void`\>
