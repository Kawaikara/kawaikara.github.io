---
title: "openInDefaultBrowser()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Open a web URL with the operating system's registered default browser. Keeping this in Main also prevents remote page content from invoking arbitrary external protocols through Electron's shell API."
displayPath: "Main/Platform/DefaultBrowser"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Platform/DefaultBrowser/functions/openInDefaultBrowser.md"
symbolKind: "Function"
---
> **openInDefaultBrowser**(`value`): `Promise`\<`void`\>

Defined in: [src/Main/Platform/DefaultBrowser.ts:22](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Platform/DefaultBrowser.ts#L22)

Open a web URL with the operating system's registered default browser.
Keeping this in Main also prevents remote page content from invoking
arbitrary external protocols through Electron's shell API.

## Parameters

### value

`string`

## Returns

`Promise`\<`void`\>
