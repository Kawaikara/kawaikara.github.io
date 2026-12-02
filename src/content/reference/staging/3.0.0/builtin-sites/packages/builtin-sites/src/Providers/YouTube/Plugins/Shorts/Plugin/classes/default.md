---
title: "default"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Built-in Sites · Providers"
description: "Optional Shorts navigation, auto-advance and publisher filtering."
displayPath: "Providers/YouTube/Plugins/Shorts/Plugin"
section: "builtin-sites"
sourceRef: "e8b28d4"
sourcePath: "packages/builtin-sites/src/Providers/YouTube/Plugins/Shorts/Plugin/classes/default.md"
symbolKind: "Class"
---
Defined in: [packages/builtin-sites/src/Providers/YouTube/Plugins/Shorts/Plugin.ts:22](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/builtin-sites/src/Providers/YouTube/Plugins/Shorts/Plugin.ts#L22)

Optional Shorts navigation, auto-advance and publisher filtering.

## Extends

- [`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/)

## Constructors

### Constructor

> **new default**(`context`): `YouTubeShortsPlugin`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:119](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L119)

Creates an instance of AbstractPlugin.

#### Parameters

##### context

[`PluginContext`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginContext/)

The context value.

#### Returns

`YouTubeShortsPlugin`

#### Inherited from

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`constructor`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#constructor)

## Properties

### autoAdvanceShorts

> `private` **autoAdvanceShorts**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `true`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/builtin-sites/src/Providers/YouTube/Plugins/Shorts/Plugin.ts:24](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/builtin-sites/src/Providers/YouTube/Plugins/Shorts/Plugin.ts#L24)

Effective automatic playback preference.

### bannedPublishers

> `private` **bannedPublishers**: readonly [`ProviderSettingListItem`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderSettingListItem/)[] = `[]`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ProviderSettingListItem/"><code>readonly ProviderSettingListItem[]</code></a></span>

Defined in: [packages/builtin-sites/src/Providers/YouTube/Plugins/Shorts/Plugin.ts:26](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/builtin-sites/src/Providers/YouTube/Plugins/Shorts/Plugin.ts#L26)

Effective publisher filter.

***

### context

> `protected` `readonly` **context**: [`PluginContext`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/PluginContext/"><code>PluginContext</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts:115](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Plugin.d.ts#L115)

The context value.

#### Inherited from

[`AbstractPlugin`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/).[`context`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/classes/AbstractPlugin/#context)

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

Defined in: [packages/builtin-sites/src/Providers/YouTube/Plugins/Shorts/Plugin.ts:28](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/builtin-sites/src/Providers/YouTube/Plugins/Shorts/Plugin.ts#L28)

Register actions and a typed publisher service through the App-owned runtime.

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

### getShortFormVideoPublisher()

> **getShortFormVideoPublisher**(): `Promise`\<[`ShortFormVideoPublisher`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ShortFormVideoPublisher/) \| `undefined`\>

Defined in: [packages/builtin-sites/src/Providers/YouTube/Plugins/Shorts/Plugin.ts:50](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/builtin-sites/src/Providers/YouTube/Plugins/Shorts/Plugin.ts#L50)

Returns the short form video publisher.

#### Returns

`Promise`\<[`ShortFormVideoPublisher`](/api/staging/3.0.0/builtin-sites/Index/InternalDeclarations/interfaces/ShortFormVideoPublisher/) \| `undefined`\>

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

### runShortsCommand()

> `private` **runShortsCommand**(`command`): `Promise`\<`void`\>

Defined in: [packages/builtin-sites/src/Providers/YouTube/Plugins/Shorts/Plugin.ts:60](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/builtin-sites/src/Providers/YouTube/Plugins/Shorts/Plugin.ts#L60)

Runs the shorts command.

#### Parameters

##### command

`"previous"` \| `"next"` \| `"announce"` \| `"ban"`

#### Returns

`Promise`\<`void`\>

***

### shortsOptions()

> `private` **shortsOptions**(`announce`): [`YouTubeShortsInjectionOptions`](/api/staging/3.0.0/builtin-sites/Providers/YouTube/Inject/Shorts/interfaces/YouTubeShortsInjectionOptions/)

Defined in: [packages/builtin-sites/src/Providers/YouTube/Plugins/Shorts/Plugin.ts:74](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/builtin-sites/src/Providers/YouTube/Plugins/Shorts/Plugin.ts#L74)

Performs the shorts options operation.

#### Parameters

##### announce

`boolean`

#### Returns

[`YouTubeShortsInjectionOptions`](/api/staging/3.0.0/builtin-sites/Providers/YouTube/Inject/Shorts/interfaces/YouTubeShortsInjectionOptions/)
