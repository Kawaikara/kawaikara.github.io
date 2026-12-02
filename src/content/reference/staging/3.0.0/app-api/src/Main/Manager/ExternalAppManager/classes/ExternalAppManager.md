---
title: "ExternalAppManager"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Coordinates adapter registration and action dispatch; application functions belong to adapters."
displayPath: "Main/Manager/ExternalAppManager"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Manager/ExternalAppManager/classes/ExternalAppManager.md"
symbolKind: "Class"
---
Defined in: [src/Main/Manager/ExternalAppManager.ts:24](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ExternalAppManager.ts#L24)

Coordinates adapter registration and action dispatch; application functions belong to adapters.

## Implements

- [`ExternalApps`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalApps/)

## Constructors

### Constructor

> **new ExternalAppManager**(`adapters`, `permissions`, `developmentConnection?`, `callbacks?`): `ExternalAppManager`

Defined in: [src/Main/Manager/ExternalAppManager.ts:36](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ExternalAppManager.ts#L36)

#### Parameters

##### adapters

readonly [`ExternalAppAdapter`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppAdapter/)[]

App-supplied integrations offered by trusted application composition.

##### permissions

[`ExternalAppPermissions`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppPermissions/classes/ExternalAppPermissions/)

Registration/approval owner; no adapter receives this authority.

##### developmentConnection?

[`DevelopmentConnection`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/DevelopmentConnection/classes/DevelopmentConnection/)

The development connection value.

##### callbacks?

[`ExternalAppCallbackServer`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppCallbackServer/classes/ExternalAppCallbackServer/) = `...`

Shared lazy authenticated callback transport.

#### Returns

`ExternalAppManager`

#### Throws

Invalid or duplicate adapter identities/declarations.

## Properties

### adapters

> `private` `readonly` **adapters**: `Map`\<`string`, [`ExternalAppAdapter`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppAdapter/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppAdapter/"><code>Map&lt;string, ExternalAppAdapter&gt;</code></a></span>

Defined in: [src/Main/Manager/ExternalAppManager.ts:26](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ExternalAppManager.ts#L26)

Candidates are not registered or authorized until consent completes.

### developmentConnection?

> `readonly` `optional` **developmentConnection?**: [`DevelopmentConnection`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/DevelopmentConnection/classes/DevelopmentConnection/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/DevelopmentConnection/classes/DevelopmentConnection/"><code>DevelopmentConnection</code></a></span>

Defined in: [src/Main/Manager/ExternalAppManager.ts:40](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ExternalAppManager.ts#L40)

The development connection value.

***

### permissions

> `readonly` **permissions**: [`ExternalAppPermissions`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppPermissions/classes/ExternalAppPermissions/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppPermissions/classes/ExternalAppPermissions/"><code>ExternalAppPermissions</code></a></span>

Defined in: [src/Main/Manager/ExternalAppManager.ts:38](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ExternalAppManager.ts#L38)

Registration/approval owner; no adapter receives this authority.

***

### providerAdapters

> `private` `readonly` **providerAdapters**: [`ProviderAppRegistry`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ProviderAppRegistry/classes/ProviderAppRegistry/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/ProviderAppRegistry/classes/ProviderAppRegistry/"><code>ProviderAppRegistry</code></a></span>

Defined in: [src/Main/Manager/ExternalAppManager.ts:29](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ExternalAppManager.ts#L29)

Provider ownership prevents unloaded Bundles from leaving executable adapters behind.

## Methods

### descriptors()

> **descriptors**(): [`ExternalAppDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppDescriptor/)[]

Defined in: [src/Main/Manager/ExternalAppManager.ts:85](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ExternalAppManager.ts#L85)

Returns detached data declarations for trusted registration settings.

#### Returns

[`ExternalAppDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppDescriptor/)[]

***

### find()

> **find**(`appId`, `providerId?`): `Promise`\<[`ExternalAppInfo`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppInfo/) \| `undefined`\>

Defined in: [src/Main/Manager/ExternalAppManager.ts:92](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ExternalAppManager.ts#L92)

Returns live installation metadata; discovery alone never finalizes registration.

#### Parameters

##### appId

`string`

##### providerId?

`string`

#### Returns

`Promise`\<[`ExternalAppInfo`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppInfo/) \| `undefined`\>

#### Implementation of

[`ExternalApps`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalApps/).[`find`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalApps/#find)

***

### forResource()

> **forResource**(`resource`): [`ExternalApps`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalApps/)

Defined in: [src/Main/Manager/ExternalAppManager.ts:275](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ExternalAppManager.ts#L275)

Gives a Provider only find/request bound to its validated source and cookie profile.

#### Parameters

##### resource

[`ExternalAppResource`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppResource/)

#### Returns

[`ExternalApps`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalApps/)

***

### offer()

> **offer**(`adapter`): `void`

Defined in: [src/Main/Manager/ExternalAppManager.ts:55](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ExternalAppManager.ts#L55)

Offers an app-owned adapter without granting its requested permissions.

#### Parameters

##### adapter

[`ExternalAppAdapter`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppAdapter/)

Trusted transport implementation and app-owned declaration.

#### Returns

`void`

#### Remarks

Remote declarations must be bound to an authenticated transport before calling this API.

***

### offerProviders()

> **offerProviders**(`providers`): `void`

Defined in: [src/Main/Manager/ExternalAppManager.ts:69](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ExternalAppManager.ts#L69)

Publishes validated Provider-owned integrations without granting permissions.

#### Parameters

##### providers

readonly [`ProviderAppRegistration`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ProviderAppRegistry/interfaces/ProviderAppRegistration/)[]

#### Returns

`void`

***

### register()

> **register**(`appId`, `provider?`): `Promise`\<`boolean`\>

Defined in: [src/Main/Manager/ExternalAppManager.ts:132](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ExternalAppManager.ts#L132)

Requests permissions before final registration, even when the user approves an empty subset.

#### Parameters

##### appId

`string`

##### provider?

[`ExternalAppProvider`](/api/staging/3.0.0/app/Common/ExternalApps/interfaces/ExternalAppProvider/)

#### Returns

`Promise`\<`boolean`\>

***

### removeProvider()

> **removeProvider**(`providerId`): `void`

Defined in: [src/Main/Manager/ExternalAppManager.ts:80](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ExternalAppManager.ts#L80)

Withdraws executable adapters belonging to an unloaded Provider.

#### Parameters

##### providerId

`string`

#### Returns

`void`

***

### request()

> **request**(`appId`, `request`, `resource?`): `Promise`\<[`ExternalAppResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ExternalAppResult/)\>

Defined in: [src/Main/Manager/ExternalAppManager.ts:159](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Manager/ExternalAppManager.ts#L159)

Calls an adapter-owned function after registration and its required grant checks.

#### Parameters

##### appId

`string`

Explicitly selected external application.

##### request

[`ExternalAppRequest`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppRequest/)

App-owned action and parameters; no media schema is assumed.

##### resource?

[`ExternalAppResource`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppResource/)

Trusted Main invocation resource, unavailable to public Provider callers.

#### Returns

`Promise`\<[`ExternalAppResult`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ExternalAppResult/)\>

Handoff result or an ordinary unavailable/unsupported/permission failure.

#### Throws

Adapter validation, installation discovery and transport failures.

#### Implementation of

[`ExternalApps`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalApps/).[`request`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalApps/#request)
