---
title: "PluginLifetime"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "App revokes authority before asynchronous Plugin cleanup."
displayPath: "Main/Functional/Bundle/BundleRuntime/InternalDeclarations"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PluginLifetime.md"
symbolKind: "Interface"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PluginAPI.d.ts:41](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PluginAPI.d.ts#L41)

App revokes authority before asynchronous Plugin cleanup.

## Properties

### signal

> `readonly` **signal**: `AbortSignal`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>AbortSignal</code></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PluginAPI.d.ts:43](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PluginAPI.d.ts#L43)

Aborted on disable, failed activation, and Provider retirement.

## Methods

### track()

> **track**\<`T`\>(`disposable`): `T`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PluginAPI.d.ts:45](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PluginAPI.d.ts#L45)

Cleanup is tracked even if a Plugin forgets to implement deactivate().

#### Type Parameters

##### T

`T` *extends* [`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/)

#### Parameters

##### disposable

`T`

#### Returns

`T`
