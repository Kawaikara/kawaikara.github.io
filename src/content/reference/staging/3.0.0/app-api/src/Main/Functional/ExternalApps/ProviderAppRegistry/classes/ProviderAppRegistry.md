---
title: "ProviderAppRegistry"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Registers Bundle-owned adapters atomically and removes them when their owners unload."
displayPath: "Main/Functional/ExternalApps/ProviderAppRegistry"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/ExternalApps/ProviderAppRegistry/classes/ProviderAppRegistry.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/ExternalApps/ProviderAppRegistry.ts:34](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ProviderAppRegistry.ts#L34)

Registers Bundle-owned adapters atomically and removes them when their owners unload.

## Constructors

### Constructor

> **new ProviderAppRegistry**(`callbacks`, `development?`): `ProviderAppRegistry`

Defined in: [src/Main/Functional/ExternalApps/ProviderAppRegistry.ts:38](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ProviderAppRegistry.ts#L38)

Creates a registry without starting any callback or native discovery operations.

#### Parameters

##### callbacks

[`ExternalAppCallbackServer`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppCallbackServer/classes/ExternalAppCallbackServer/)

Shared lazy authenticated resource transport.

##### development?

[`DevelopmentConnection`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/DevelopmentConnection/classes/DevelopmentConnection/)

Optional isolated development connection.

#### Returns

`ProviderAppRegistry`

## Properties

### callbacks

> `private` `readonly` **callbacks**: [`ExternalAppCallbackServer`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppCallbackServer/classes/ExternalAppCallbackServer/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppCallbackServer/classes/ExternalAppCallbackServer/"><code>ExternalAppCallbackServer</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ProviderAppRegistry.ts:40](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ProviderAppRegistry.ts#L40)

Shared lazy authenticated resource transport.

### development?

> `private` `readonly` `optional` **development?**: [`DevelopmentConnection`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/DevelopmentConnection/classes/DevelopmentConnection/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/DevelopmentConnection/classes/DevelopmentConnection/"><code>DevelopmentConnection</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ProviderAppRegistry.ts:42](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ProviderAppRegistry.ts#L42)

Optional isolated development connection.

***

### entries

> `private` **entries**: `Map`\<`string`, [`Entry`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ProviderAppRegistry/InternalDeclarations/interfaces/Entry/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/ProviderAppRegistry/InternalDeclarations/interfaces/Entry/"><code>Map&lt;string, Entry&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ProviderAppRegistry.ts:36](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ProviderAppRegistry.ts#L36)

Current app declarations and owning Provider adapters.

## Methods

### descriptors()

> **descriptors**(): [`ExternalAppDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppDescriptor/)[]

Defined in: [src/Main/Functional/ExternalApps/ProviderAppRegistry.ts:95](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ProviderAppRegistry.ts#L95)

Returns detached permission/action declarations for settings.

#### Returns

[`ExternalAppDescriptor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ExternalAppDescriptor/)[]

***

### get()

> **get**(`id`, `providerId?`): [`ExternalAppAdapter`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppAdapter/) \| `undefined`

Defined in: [src/Main/Functional/ExternalApps/ProviderAppRegistry.ts:88](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ProviderAppRegistry.ts#L88)

Resolves the requesting Provider's implementation; discovery may use any identical declaration.

#### Parameters

##### id

`string`

##### providerId?

`string`

#### Returns

[`ExternalAppAdapter`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppAdapter/interfaces/ExternalAppAdapter/) \| `undefined`

***

### register()

> **register**(`providers`): `void`

Defined in: [src/Main/Functional/ExternalApps/ProviderAppRegistry.ts:45](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ProviderAppRegistry.ts#L45)

Validates a batch before publication; conflicts never partially install integrations.

#### Parameters

##### providers

readonly [`ProviderAppRegistration`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ProviderAppRegistry/interfaces/ProviderAppRegistration/)[]

#### Returns

`void`

***

### remove()

> **remove**(`providerId`): `void`

Defined in: [src/Main/Functional/ExternalApps/ProviderAppRegistry.ts:101](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/ExternalApps/ProviderAppRegistry.ts#L101)

Removes one owner and stops discovery when its last integration disappears.

#### Parameters

##### providerId

`string`

#### Returns

`void`
