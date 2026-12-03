---
title: "PluginRuntime"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Host-owned Plugin execution for exactly one Provider activation."
displayPath: "Main/Functional/Bundle/Plugin/PluginRuntime"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Bundle/Plugin/PluginRuntime/classes/PluginRuntime.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:48](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L48)

Host-owned Plugin execution for exactly one Provider activation.

## Constructors

### Constructor

> **new PluginRuntime**(`source`, `provider`): `PluginRuntime`

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:69](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L69)

Scope all registrations to the host Provider's permission set.

#### Parameters

##### source

[`SiteContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteContext/)

Permission-filtered services from the active Provider.

##### provider

[`ProviderMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderMetadata/)

Canonical identity and granted permissions.

#### Returns

`PluginRuntime`

## Properties

### actions

> `private` `readonly` **actions**: `Map`\<`string`, [`PluginActionRegistration`](/api/staging/3.0.0/app/Main/Functional/Bundle/Plugin/PluginRuntime/InternalDeclarations/interfaces/PluginActionRegistration/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Plugin/PluginRuntime/InternalDeclarations/interfaces/PluginActionRegistration/"><code>Map&lt;string, PluginActionRegistration&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:56](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L56)

Only one Plugin can own a given action id.

### active

> `private` `readonly` **active**: `Map`\<`string`, [`ActivePlugin`](/api/staging/3.0.0/app/Main/Functional/Bundle/Plugin/PluginRuntime/InternalDeclarations/interfaces/ActivePlugin/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Plugin/PluginRuntime/InternalDeclarations/interfaces/ActivePlugin/"><code>Map&lt;string, ActivePlugin&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:52](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L52)

Reverse-order shutdown uses insertion order.

***

### capabilities

> `readonly` **capabilities**: [`CapabilityRegistry`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/CapabilityRegistry/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/CapabilityRegistry/"><code>CapabilityRegistry</code></a></span>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:66](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L66)

Facade supplied to Provider code and App consumers.

***

### pending

> `private` `readonly` **pending**: `Set`\<`Promise`\<`void`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set"><code>Set&lt;Promise&lt;void&gt;&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:62](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L62)

Plugin failures can finish teardown asynchronously without retaining authority.

***

### provider

> `private` `readonly` **provider**: [`ProviderMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderMetadata/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderMetadata/"><code>ProviderMetadata</code></a></span>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:73](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L73)

Canonical identity and granted permissions.

***

### providerResources

> `private` `readonly` **providerResources**: [`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/)[] = `[]`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/"><code>Disposable[]</code></a></span>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:60](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L60)

Provider-owned capability registrations.

***

### registry

> `private` `readonly` **registry**: [`ScopedCapabilityRegistry`](/api/staging/3.0.0/app/Main/Functional/Bundle/Plugin/CapabilityRegistry/classes/ScopedCapabilityRegistry/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Plugin/CapabilityRegistry/classes/ScopedCapabilityRegistry/"><code>ScopedCapabilityRegistry</code></a></span>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:50](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L50)

Versioned Provider/Plugin descriptor contracts.

***

### requests

> `private` `readonly` **requests**: `Set`\<[`PluginRequestRegistration`](/api/staging/3.0.0/app/Main/Functional/Bundle/Plugin/PluginRuntime/InternalDeclarations/interfaces/PluginRequestRegistration/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Plugin/PluginRuntime/InternalDeclarations/interfaces/PluginRequestRegistration/"><code>Set&lt;PluginRequestRegistration&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:58](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L58)

Stable registration order breaks equal-priority ties.

***

### retired

> `private` **retired**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:64](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L64)

Retired runtimes cannot be revived by a queued settings save.

***

### source

> `private` `readonly` **source**: [`SiteContext`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteContext/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteContext/"><code>SiteContext</code></a></span>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:71](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L71)

Permission-filtered services from the active Provider.

***

### states

> `private` `readonly` **states**: `Map`\<`string`, [`PluginRuntimeState`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderCatalog/InternalDeclarations/interfaces/PluginRuntimeState/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderCatalog/InternalDeclarations/interfaces/PluginRuntimeState/"><code>Map&lt;string, PluginRuntimeState&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:54](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L54)

Execution status is separate from the user's enabled preference.

## Methods

### createScope()

> `private` **createScope**(`registration`, `settings`): [`PluginScope`](/api/staging/3.0.0/app/Main/Functional/Bundle/Plugin/PluginScope/classes/PluginScope/)

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:131](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L131)

Grants only Provider-authorized services and owns all Plugin registrations.

#### Parameters

##### registration

[`RegisteredRuntimePlugin`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredRuntimePlugin/)

##### settings

[`ProviderSettings`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderSettings/)

#### Returns

[`PluginScope`](/api/staging/3.0.0/app/Main/Functional/Bundle/Plugin/PluginScope/classes/PluginScope/)

***

### deactivate()

> `private` **deactivate**(`id`, `entry`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:327](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L327)

Cleanup failure cannot stop other Plugins from releasing their resources.

#### Parameters

##### id

`string`

##### entry

[`ActivePlugin`](/api/staging/3.0.0/app/Main/Functional/Bundle/Plugin/PluginRuntime/InternalDeclarations/interfaces/ActivePlugin/)

#### Returns

`Promise`\<`void`\>

***

### fail()

> `private` **fail**(`id`, `error`): `void`

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:339](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L339)

Keep failed activations isolated from the Provider while exposing diagnostic status.

#### Parameters

##### id

`string`

##### error

`unknown`

#### Returns

`void`

***

### handleAction()

> **handleAction**(`id`): `Promise`\<`boolean`\>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:231](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L231)

Handle Plugin actions first; unknown IDs remain Provider-owned.

#### Parameters

##### id

`string`

#### Returns

`Promise`\<`boolean`\>

***

### listStates()

> **listStates**(): [`PluginRuntimeState`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderCatalog/InternalDeclarations/interfaces/PluginRuntimeState/)[]

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:284](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L284)

Snapshots are safe to expose through the existing Bundle runtime IPC.

#### Returns

[`PluginRuntimeState`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderCatalog/InternalDeclarations/interfaces/PluginRuntimeState/)[]

***

### retire()

> **retire**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:289](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L289)

Synchronously revoke all authority, then await captured reverse-order deactivation.

#### Returns

`Promise`\<`void`\>

***

### start()

> `private` **start**(`registration`, `settings`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:198](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L198)

Publishes activation only if this instance still owns its scope after awaiting user code.

#### Parameters

##### registration

[`RegisteredRuntimePlugin`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredRuntimePlugin/)

##### settings

[`ProviderSettings`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderSettings/)

#### Returns

`Promise`\<`void`\>

***

### stop()

> `private` **stop**(`id`): `void`

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:318](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L318)

Disabling removes registrations before any user-supplied async cleanup.

#### Parameters

##### id

`string`

#### Returns

`void`

***

### sync()

> **sync**(`registrations`, `settings`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:90](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L90)

Apply desired state; only changed live settings notify active Plugins.

#### Parameters

##### registrations

readonly [`RegisteredRuntimePlugin`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredRuntimePlugin/)[]

##### settings

[`ProviderSettings`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderSettings/)

#### Returns

`Promise`\<`void`\>

***

### trackCleanup()

> `private` **trackCleanup**(`task`): `void`

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:352](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L352)

Retain cleanup promises until settled so retirement can drain outstanding work.

#### Parameters

##### task

`Promise`\<`void`\>

#### Returns

`void`

***

### transformRequest()

> **transformRequest**(`request`, `base?`): [`SiteRequestRedirect`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteRequestRedirect/) \| `undefined`

Defined in: [src/Main/Functional/Bundle/Plugin/PluginRuntime.ts:243](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Plugin/PluginRuntime.ts#L243)

Cancellation overrides every redirect; equal priorities preserve registration order.

#### Parameters

##### request

[`SiteRequestDetails`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteRequestDetails/)

##### base?

[`SiteRequestRedirect`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteRequestRedirect/)

#### Returns

[`SiteRequestRedirect`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/SiteRequestRedirect/) \| `undefined`
