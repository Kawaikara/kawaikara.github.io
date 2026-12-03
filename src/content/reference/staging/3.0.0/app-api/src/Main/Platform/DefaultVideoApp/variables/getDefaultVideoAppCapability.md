---
title: "getDefaultVideoAppCapability"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Return the optional default-video-app settings capability."
displayPath: "Main/Platform/DefaultVideoApp"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Platform/DefaultVideoApp/variables/getDefaultVideoAppCapability.md"
symbolKind: "Variable"
---
> `const` **getDefaultVideoAppCapability**: () => `boolean` \| `undefined` = `implementation.getDefaultVideoAppCapability`

Defined in: [src/Main/Platform/DefaultVideoApp.ts:25](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Platform/DefaultVideoApp.ts#L25)

Return the optional default-video-app settings capability.

Omit the settings capability on unsupported desktops.

## Returns

`boolean` \| `undefined`
