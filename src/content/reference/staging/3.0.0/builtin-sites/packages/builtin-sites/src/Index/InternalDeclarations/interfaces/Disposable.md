---
title: "Disposable"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Index"
description: "A resource registration whose dispose() releases owned listeners, timers or other handles. Implementations should tolerate repeated disposal."
displayPath: "Index/InternalDeclarations"
section: "builtin-sites"
sourceRef: "e8b28d4"
sourcePath: "packages/builtin-sites/src/Index/InternalDeclarations/interfaces/Disposable.md"
symbolKind: "Interface"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts:5](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts#L5)

A resource registration whose dispose() releases owned listeners, timers or
other handles. Implementations should tolerate repeated disposal.

## Extended by

- [`SiteExternalLoginFlow`](/api/staging/3.0.0/builtin-sites/Providers/Watcha/Provider/InternalDeclarations/interfaces/SiteExternalLoginFlow/)

## Methods

### dispose()

> **dispose**(): `void`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts:10](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts#L10)

Release resources owned by this registration. The concrete registration defines
whether release is synchronous and whether errors propagate.

#### Returns

`void`
