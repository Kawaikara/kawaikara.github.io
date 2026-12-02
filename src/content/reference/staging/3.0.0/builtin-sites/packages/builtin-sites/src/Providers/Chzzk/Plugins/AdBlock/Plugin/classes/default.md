---
title: "default"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Providers"
description: "Optional request blocking, page patches and clip advertisement fallback."
displayPath: "Providers/Chzzk/Plugins/AdBlock/Plugin"
section: "builtin-sites"
sourceRef: "5170c4d"
sourcePath: "packages/builtin-sites/src/Providers/Chzzk/Plugins/AdBlock/Plugin/classes/default.md"
symbolKind: "Class"
---
Defined in: [packages/builtin-sites/src/Providers/Chzzk/Plugins/AdBlock/Plugin.ts:18](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/builtin-sites/src/Providers/Chzzk/Plugins/AdBlock/Plugin.ts#L18)

Optional request blocking, page patches and clip advertisement fallback.

## Extends

- [`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/)

## Constructors

### Constructor

> **new default**(`context`): `ChzzkAdBlockPlugin`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:117](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L117)

Creates an instance of AbstractPlugin.

#### Parameters

##### context

[`PluginContext`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginContext/)

The context value.

#### Returns

`ChzzkAdBlockPlugin`

#### Inherited from

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`constructor`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#constructor)

## Properties

### context

> `protected` `readonly` **context**: [`PluginContext`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginContext/"><code>PluginContext</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:113](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L113)

The context value.

#### Inherited from

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`context`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#context)

### subscriptions

> `protected` `readonly` **subscriptions**: [`DisposableStore`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/DisposableStore/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/DisposableStore/"><code>DisposableStore</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:115](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L115)

The subscriptions value.

#### Inherited from

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`subscriptions`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#subscriptions)

## Methods

### activate()

> **activate**(): `void`

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Plugins/AdBlock/Plugin.ts:20](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/builtin-sites/src/Providers/Chzzk/Plugins/AdBlock/Plugin.ts#L20)

Every registration is owned and automatically revoked by App.

#### Returns

`void`

#### Overrides

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`activate`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#activate)

***

### deactivate()

> **deactivate**(): `Promise`\<`void`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:135](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L135)

Dispose registrations stored in subscriptions. Kawaikara has already revoked
Plugin authority when cleanup begins, so do not initiate new privileged work
here. Overrides must preserve super.deactivate() and release their own
resources.

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`deactivate`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#deactivate)

***

### requirePage()

> `protected` **requirePage**(): [`PluginPageAPI`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/PluginPageAPI/)

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:128](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L128)

Fail clearly when a Plugin requires a capability its Provider did not request.

#### Returns

[`PluginPageAPI`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/PluginPageAPI/)

#### Inherited from

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`requirePage`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#requirepage)
