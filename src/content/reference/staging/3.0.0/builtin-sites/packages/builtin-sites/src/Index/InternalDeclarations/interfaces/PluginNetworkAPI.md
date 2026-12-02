---
title: "PluginNetworkAPI"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Index"
description: "App-managed request hooks. Higher priority runs first; cancellation always wins."
displayPath: "Index/InternalDeclarations"
section: "builtin-sites"
sourceRef: "5170c4d"
sourcePath: "packages/builtin-sites/src/Index/InternalDeclarations/interfaces/PluginNetworkAPI.md"
symbolKind: "Interface"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PluginAPI.d.ts:24](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PluginAPI.d.ts#L24)

App-managed request hooks. Higher priority runs first; cancellation always wins.

## Methods

### onBeforeRequest()

> **onBeforeRequest**(`handler`, `priority?`): [`Disposable`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/Disposable/)

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PluginAPI.d.ts:26](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PluginAPI.d.ts#L26)

Hooks observe the original request; the first redirect wins.

#### Parameters

##### handler

(`request`) => [`SiteRequestRedirect`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteRequestRedirect/) \| `undefined`

##### priority?

`number`

#### Returns

[`Disposable`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/Disposable/)
