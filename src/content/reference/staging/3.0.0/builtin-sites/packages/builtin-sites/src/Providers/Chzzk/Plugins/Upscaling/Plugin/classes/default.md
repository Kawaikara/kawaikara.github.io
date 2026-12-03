---
title: "default"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Providers"
description: "Optional live/VOD processing. Selection never mutates original playback or App site policy."
displayPath: "Providers/Chzzk/Plugins/Upscaling/Plugin"
section: "builtin-sites"
sourceRef: "549a353"
sourcePath: "packages/builtin-sites/src/Providers/Chzzk/Plugins/Upscaling/Plugin/classes/default.md"
symbolKind: "Class"
---
Defined in: [packages/builtin-sites/src/Providers/Chzzk/Plugins/Upscaling/Plugin.ts:53](https://github.com/fabyday/kawaikara/blob/549a353/packages/builtin-sites/src/Providers/Chzzk/Plugins/Upscaling/Plugin.ts#L53)

Optional live/VOD processing. Selection never mutates original playback or App site policy.

## Extends

- [`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/)

## Constructors

### Constructor

> **new default**(`context`): `ChzzkUpscalingPlugin`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:119](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L119)

Creates an instance of AbstractPlugin.

#### Parameters

##### context

[`PluginContext`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginContext/)

The context value.

#### Returns

`ChzzkUpscalingPlugin`

#### Inherited from

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`constructor`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#constructor)

## Properties

### configuration

> `private` **configuration**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `''`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Plugins/Upscaling/Plugin.ts:57](https://github.com/fabyday/kawaikara/blob/549a353/packages/builtin-sites/src/Providers/Chzzk/Plugins/Upscaling/Plugin.ts#L57)

Unrelated Provider settings must not recompile this effect.

### context

> `protected` `readonly` **context**: [`PluginContext`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginContext/"><code>PluginContext</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:115](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L115)

The context value.

#### Inherited from

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`context`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#context)

***

### registration?

> `private` `optional` **registration?**: [`Disposable`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/Disposable/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/Disposable/"><code>Disposable</code></a></span>

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Plugins/Upscaling/Plugin.ts:55](https://github.com/fabyday/kawaikara/blob/549a353/packages/builtin-sites/src/Providers/Chzzk/Plugins/Upscaling/Plugin.ts#L55)

Exactly one active effect registration for this Plugin.

***

### subscriptions

> `protected` `readonly` **subscriptions**: [`DisposableStore`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/DisposableStore/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/DisposableStore/"><code>DisposableStore</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:117](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L117)

The subscriptions value.

#### Inherited from

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`subscriptions`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#subscriptions)

## Methods

### activate()

> **activate**(): `void`

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Plugins/Upscaling/Plugin.ts:59](https://github.com/fabyday/kawaikara/blob/549a353/packages/builtin-sites/src/Providers/Chzzk/Plugins/Upscaling/Plugin.ts#L59)

Register settings observation without site reload.

#### Returns

`void`

#### Overrides

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`activate`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#activate)

***

### apply()

> `private` **apply**(): `void`

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Plugins/Upscaling/Plugin.ts:66](https://github.com/fabyday/kawaikara/blob/549a353/packages/builtin-sites/src/Providers/Chzzk/Plugins/Upscaling/Plugin.ts#L66)

Plugin decides eligible content; App only receives an eligible video resolver.

#### Returns

`void`

***

### deactivate()

> **deactivate**(): `Promise`\<`void`\>

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Plugins/Upscaling/Plugin.ts:64](https://github.com/fabyday/kawaikara/blob/549a353/packages/builtin-sites/src/Providers/Chzzk/Plugins/Upscaling/Plugin.ts#L64)

App-owned disposable removes GPU work even after Plugin authority is revoked.

#### Returns

`Promise`\<`void`\>

#### Overrides

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`deactivate`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#deactivate)

***

### requirePage()

> `protected` **requirePage**(): [`PluginPageAPI`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/PluginPageAPI/)

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:130](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L130)

Fail clearly when a Plugin requires a capability its Provider did not request.

#### Returns

[`PluginPageAPI`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/PluginPageAPI/)

#### Inherited from

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`requirePage`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#requirepage)
