---
title: "PluginScope"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Independent authority and registrations for exactly one Plugin activation."
displayPath: "Main/Functional/Bundle/Plugin/PluginScope"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Bundle/Plugin/PluginScope/classes/PluginScope.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/Bundle/Plugin/PluginScope.ts:15](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Plugin/PluginScope.ts#L15)

Independent authority and registrations for exactly one Plugin activation.

## Constructors

### Constructor

> **new PluginScope**(`source`, `provider`, `metadata`, `values`, `registry`, `network`, `registerAction`): `PluginScope`

Defined in: [src/Main/Functional/Bundle/Plugin/PluginScope.ts:30](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Plugin/PluginScope.ts#L30)

Construct facades without giving Plugins ownership of the Provider pipeline.

#### Parameters

##### source

[`SiteContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteContext/)

##### provider

[`ProviderMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderMetadata/)

##### metadata

[`PluginMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/InternalDeclarations/interfaces/PluginMetadata/)

Declared settings boundary and diagnostic identity.

##### values

[`ProviderSettings`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderSettings/)

##### registry

[`ScopedCapabilityRegistry`](/api/staging/3.0.0/app/Main/Functional/Bundle/Plugin/CapabilityRegistry/classes/ScopedCapabilityRegistry/)

##### network

[`PluginNetworkAPI`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PluginNetworkAPI/) \| `undefined`

##### registerAction

(`id`, `handler`) => [`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/)

#### Returns

`PluginScope`

## Properties

### abort

> `private` `readonly` **abort**: `AbortController`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>AbortController</code></span>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginScope.ts:17](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Plugin/PluginScope.ts#L17)

Cooperative cancellation for pending work.

### context

> `readonly` **context**: [`PluginContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PluginContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PluginContext/"><code>PluginContext</code></a></span>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginScope.ts:27](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Plugin/PluginScope.ts#L27)

Plugin identity and permission-restricted facades.

***

### disposables

> `private` `readonly` **disposables**: `Set`\<[`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/"><code>Set&lt;Disposable&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginScope.ts:19](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Plugin/PluginScope.ts#L19)

Cleanup continues after individual failures.

***

### listeners

> `private` `readonly` **listeners**: `Set`\<(`settings`) => `void` \| `Promise`\<`void`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set"><code>Set&lt;(settings) =&gt; void | Promise&lt;void&gt;&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginScope.ts:23](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Plugin/PluginScope.ts#L23)

Active setting observers.

***

### metadata

> `private` `readonly` **metadata**: [`PluginMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/InternalDeclarations/interfaces/PluginMetadata/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/InternalDeclarations/interfaces/PluginMetadata/"><code>PluginMetadata</code></a></span>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginScope.ts:34](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Plugin/PluginScope.ts#L34)

Declared settings boundary and diagnostic identity.

***

### values

> `private` **values**: [`ProviderSettings`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderSettings/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderSettings/"><code>ProviderSettings</code></a></span>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginScope.ts:21](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Plugin/PluginScope.ts#L21)

Saved values are cloned at the boundary.

## Methods

### assertActive()

> `private` **assertActive**(): `void`

Defined in: [src/Main/Functional/Bundle/Plugin/PluginScope.ts:367](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Plugin/PluginScope.ts#L367)

One disabled Plugin cannot retain authority through its still-active Provider.

#### Returns

`void`

***

### retire()

> **retire**(): `void`

Defined in: [src/Main/Functional/Bundle/Plugin/PluginScope.ts:285](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Plugin/PluginScope.ts#L285)

Revoke now; caller may await Plugin.deactivate separately. Idempotent.

#### Returns

`void`

***

### run()

> `private` **run**\<`T`\>(`operation`): `Promise`\<`T`\>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginScope.ts:319](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Plugin/PluginScope.ts#L319)

Fence both issuance and completion of asynchronous work.

#### Type Parameters

##### T

`T`

#### Parameters

##### operation

() => `T` \| `Promise`\<`T`\>

#### Returns

`Promise`\<`T`\>

***

### snapshot()

> `private` **snapshot**(): [`ProviderSettings`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderSettings/)

Defined in: [src/Main/Functional/Bundle/Plugin/PluginScope.ts:327](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Plugin/PluginScope.ts#L327)

Detached values include only this Plugin's declared keys and defaults.

#### Returns

[`ProviderSettings`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderSettings/)

***

### track()

> `private` **track**\<`T`\>(`item`): `T`

Defined in: [src/Main/Functional/Bundle/Plugin/PluginScope.ts:300](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Plugin/PluginScope.ts#L300)

Immediately dispose late registrations instead of leaking them.

#### Type Parameters

##### T

`T` *extends* [`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/)

#### Parameters

##### item

`T`

#### Returns

`T`

***

### update()

> **update**(`values`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginScope.ts:275](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Plugin/PluginScope.ts#L275)

Persisted values arrive from Main, never from direct Plugin writes.

#### Parameters

##### values

[`ProviderSettings`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderSettings/)

#### Returns

`Promise`\<`void`\>
