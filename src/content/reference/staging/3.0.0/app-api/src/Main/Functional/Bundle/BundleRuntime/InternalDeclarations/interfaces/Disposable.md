---
title: "Disposable"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "A resource registration whose dispose() releases owned listeners, timers or other handles. Implementations should tolerate repeated disposal."
displayPath: "Main/Functional/Bundle/BundleRuntime/InternalDeclarations"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable.md"
symbolKind: "Interface"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts:5](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts#L5)

A resource registration whose dispose() releases owned listeners, timers or
other handles. Implementations should tolerate repeated disposal.

## Methods

### dispose()

> **dispose**(): `void`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts:10](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts#L10)

Release resources owned by this registration. The concrete registration defines
whether release is synchronous and whether errors propagate.

#### Returns

`void`
