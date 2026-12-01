---
title: "shouldInstallUpdateSilently"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/Platform/Updates.ts:22"
displayPath: "Main/Platform/Updates"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Platform/Updates/variables/shouldInstallUpdateSilently.md"
symbolKind: "Variable"
---
> `const` **shouldInstallUpdateSilently**: () => `boolean` = `implementation.shouldInstallUpdateSilently`

Defined in: [src/Main/Platform/Updates.ts:22](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/Platform/Updates.ts#L22)

Whether the native installer supports an in-app consent flow.

In-app consent replaces the NSIS wizard; other updaters retain their native behavior.

## Returns

`boolean`
