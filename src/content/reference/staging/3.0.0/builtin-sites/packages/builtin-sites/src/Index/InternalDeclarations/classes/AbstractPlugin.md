---
title: "Abstract Class: AbstractPlugin"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Index"
description: "Defined in: ../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:107"
displayPath: "Index/InternalDeclarations"
section: "builtin-sites"
sourceRef: "8d72d56"
sourcePath: "packages/builtin-sites/src/Index/InternalDeclarations/classes/AbstractPlugin.md"
symbolKind: "Reference"
---
Represents the abstract plugin.

## Extended by

- [`default`](/api/staging/3.0.0/builtin-sites/Providers/AppleTv/Plugins/Storefront/Plugin/classes/default/)
- [`default`](/api/staging/3.0.0/builtin-sites/Providers/Chzzk/Plugins/AdBlock/Plugin/classes/default/)
- [`default`](/api/staging/3.0.0/builtin-sites/Providers/Chzzk/Plugins/Clips/Plugin/classes/default/)
- [`default`](/api/staging/3.0.0/builtin-sites/Providers/Chzzk/Plugins/Quality/Plugin/classes/default/)
- [`default`](/api/staging/3.0.0/builtin-sites/Providers/Chzzk/Plugins/Upscaling/Plugin/classes/default/)
- [`default`](/api/staging/3.0.0/builtin-sites/Providers/Wavve/Plugins/ResponsiveViewport/Plugin/classes/default/)
- [`default`](/api/staging/3.0.0/builtin-sites/Providers/YouTube/Plugins/Shorts/Plugin/classes/default/)

## Constructors

### Constructor

> **new AbstractPlugin**(`context`): `AbstractPlugin`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:113](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L113)

Creates an instance of AbstractPlugin.

#### Parameters

##### context

[`PluginContext`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginContext/)

The context value.

#### Returns

`AbstractPlugin`

## Properties

### context

> `protected` `readonly` **context**: [`PluginContext`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginContext/"><code>PluginContext</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:109](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L109)

The context value.

### subscriptions

> `protected` `readonly` **subscriptions**: [`DisposableStore`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/DisposableStore/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/DisposableStore/"><code>DisposableStore</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:111](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L111)

The subscriptions value.

## Methods

### activate()

> `abstract` **activate**(): `void` \| `Promise`\<`void`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:117](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L117)

Performs the activate operation.

#### Returns

`void` \| `Promise`\<`void`\>

***

### deactivate()

> **deactivate**(): `Promise`\<`void`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:121](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L121)

Performs the deactivate operation.

#### Returns

`Promise`\<`void`\>

***

### requirePage()

> `protected` **requirePage**(): [`PluginPageAPI`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/PluginPageAPI/)

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:119](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L119)

Fail clearly when a Plugin requires a capability its Provider did not request.

#### Returns

[`PluginPageAPI`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/PluginPageAPI/)
