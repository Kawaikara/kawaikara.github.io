---
title: "default"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Providers"
description: "Optional quality rewriting and player quality menu integration."
displayPath: "Providers/Chzzk/Plugins/Quality/Plugin"
section: "builtin-sites"
sourceRef: "e8b28d4"
sourcePath: "packages/builtin-sites/src/Providers/Chzzk/Plugins/Quality/Plugin/classes/default.md"
symbolKind: "Class"
---
Defined in: [packages/builtin-sites/src/Providers/Chzzk/Plugins/Quality/Plugin.ts:19](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/builtin-sites/src/Providers/Chzzk/Plugins/Quality/Plugin.ts#L19)

Optional quality rewriting and player quality menu integration.

## Extends

- [`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/)

## Constructors

### Constructor

> **new default**(`context`): `ChzzkQualityPlugin`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:119](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L119)

Creates an instance of AbstractPlugin.

#### Parameters

##### context

[`PluginContext`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginContext/)

The context value.

#### Returns

`ChzzkQualityPlugin`

#### Inherited from

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`constructor`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#constructor)

## Properties

### context

> `protected` `readonly` **context**: [`PluginContext`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginContext/"><code>PluginContext</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:115](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L115)

The context value.

#### Inherited from

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`context`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#context)

### qualityBypassTarget

> `private` **qualityBypassTarget**: `"1080p"` \| `"720p"` \| `undefined` = `'1080p'`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;1080p&quot; | &quot;720p&quot; | undefined</code></span>

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Plugins/Quality/Plugin.ts:21](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/builtin-sites/src/Providers/Chzzk/Plugins/Quality/Plugin.ts#L21)

Preserve the initial 1080p behavior.

***

### qualityRedirectCount

> `private` **qualityRedirectCount**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `0`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Plugins/Quality/Plugin.ts:23](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/builtin-sites/src/Providers/Chzzk/Plugins/Quality/Plugin.ts#L23)

Rate-limit repeated request diagnostics.

***

### subscriptions

> `protected` `readonly` **subscriptions**: [`DisposableStore`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/DisposableStore/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/DisposableStore/"><code>DisposableStore</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:117](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L117)

The subscriptions value.

#### Inherited from

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`subscriptions`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#subscriptions)

## Methods

### activate()

> **activate**(): `void`

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Plugins/Quality/Plugin.ts:25](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/builtin-sites/src/Providers/Chzzk/Plugins/Quality/Plugin.ts#L25)

Host owns registration, ordering, and revocation.

#### Returns

`void`

#### Overrides

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`activate`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#activate)

***

### deactivate()

> **deactivate**(): `Promise`\<`void`\>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:137](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L137)

Dispose registrations stored in subscriptions. Kawaikara has already revoked
Plugin authority when cleanup begins, so do not initiate new privileged work
here. Overrides must preserve super.deactivate() and release their own
resources.

#### Returns

`Promise`\<`void`\>

#### Inherited from

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`deactivate`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#deactivate)

***

### onBeforeRequest()

> `private` **onBeforeRequest**(`details`): [`SiteRequestRedirect`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteRequestRedirect/) \| `undefined`

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Plugins/Quality/Plugin.ts:59](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/builtin-sites/src/Providers/Chzzk/Plugins/Quality/Plugin.ts#L59)

Site-specific rewrite policy; Electron interception stays in App.

#### Parameters

##### details

[`SiteRequestDetails`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteRequestDetails/)

#### Returns

[`SiteRequestRedirect`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/SiteRequestRedirect/) \| `undefined`

***

### requirePage()

> `protected` **requirePage**(): [`PluginPageAPI`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/PluginPageAPI/)

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:130](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L130)

Fail clearly when a Plugin requires a capability its Provider did not request.

#### Returns

[`PluginPageAPI`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/type-aliases/PluginPageAPI/)

#### Inherited from

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`requirePage`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#requirepage)

***

### setQualityBypassTarget()

> `private` **setQualityBypassTarget**(`target`, `reason`): `void`

Defined in: [packages/builtin-sites/src/Providers/Chzzk/Plugins/Quality/Plugin.ts:96](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/builtin-sites/src/Providers/Chzzk/Plugins/Quality/Plugin.ts#L96)

Sets the quality bypass target.

#### Parameters

##### target

`"1080p"` \| `"720p"` \| `undefined`

##### reason

`string`

#### Returns

`void`
