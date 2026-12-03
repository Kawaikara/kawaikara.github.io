---
title: "default"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Providers"
description: "Optional clip navigation and auto-advance."
displayPath: "Providers/Chzzk/Plugins/Clips/Plugin"
section: "builtin-sites"
sourceRef: "549a353"
sourcePath: "packages/builtin-sites/src/Providers/Chzzk/Plugins/Clips/Plugin/classes/default.md"
symbolKind: "Class"
---
Defined in: [packages/builtin-sites/src/Providers/Chzzk/Plugins/Clips/Plugin.ts:38](https://github.com/fabyday/kawaikara/blob/549a353/packages/builtin-sites/src/Providers/Chzzk/Plugins/Clips/Plugin.ts#L38)

Optional clip navigation and auto-advance.

## Extends

- [`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/)

## Constructors

### Constructor

> **new default**(`context`): `ChzzkClipsPlugin`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:119](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L119)

Creates an instance of AbstractPlugin.

#### Parameters

##### context

[`PluginContext`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginContext/)

The context value.

#### Returns

`ChzzkClipsPlugin`

#### Inherited from

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`constructor`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#constructor)

## Properties

### autoAdvanceClips

> `private` **autoAdvanceClips**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `true`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Plugins/Clips/Plugin.ts:40](https://github.com/fabyday/kawaikara/blob/549a353/packages/builtin-sites/src/Providers/Chzzk/Plugins/Clips/Plugin.ts#L40)

Effective playback preference.

### context

> `protected` `readonly` **context**: [`PluginContext`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginContext/"><code>PluginContext</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:115](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L115)

The context value.

#### Inherited from

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`context`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#context)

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

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Plugins/Clips/Plugin.ts:42](https://github.com/fabyday/kawaikara/blob/549a353/packages/builtin-sites/src/Providers/Chzzk/Plugins/Clips/Plugin.ts#L42)

Read settings before registering page injections.

#### Returns

`void`

#### Overrides

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`activate`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#activate)

***

### clipsOptions()

> `private` **clipsOptions**(`announce`): [`ChzzkClipsInjectionOptions`](/api/staging/3.0.0/builtin-sites/Providers/Chzzk/Inject/Clips/interfaces/ChzzkClipsInjectionOptions/)

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Plugins/Clips/Plugin.ts:87](https://github.com/fabyday/kawaikara/blob/549a353/packages/builtin-sites/src/Providers/Chzzk/Plugins/Clips/Plugin.ts#L87)

Performs the clips options operation.

#### Parameters

##### announce

`boolean`

#### Returns

[`ChzzkClipsInjectionOptions`](/api/staging/3.0.0/builtin-sites/Providers/Chzzk/Inject/Clips/interfaces/ChzzkClipsInjectionOptions/)

***

### deactivate()

> **deactivate**(): `Promise`\<`void`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:137](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L137)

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

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:130](https://github.com/fabyday/kawaikara/blob/549a353/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L130)

Fail clearly when a Plugin requires a capability its Provider did not request.

#### Returns

[`PluginPageAPI`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/PluginPageAPI/)

#### Inherited from

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`requirePage`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#requirepage)

***

### runClipsCommand()

> `private` **runClipsCommand**(`command`): `Promise`\<`void`\>

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Plugins/Clips/Plugin.ts:66](https://github.com/fabyday/kawaikara/blob/549a353/packages/builtin-sites/src/Providers/Chzzk/Plugins/Clips/Plugin.ts#L66)

Runs the clips command.

#### Parameters

##### command

`"previous"` \| `"next"` \| `"announce"`

#### Returns

`Promise`\<`void`\>
