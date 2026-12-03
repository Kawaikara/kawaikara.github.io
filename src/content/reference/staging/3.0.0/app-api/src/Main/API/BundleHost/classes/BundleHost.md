---
title: "BundleHost"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Hosts site-api Bundles with registration, replacement, and rollback ownership."
displayPath: "Main/API/BundleHost"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/API/BundleHost/classes/BundleHost.md"
symbolKind: "Class"
---
Defined in: [src/Main/API/BundleHost.ts:9](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/API/BundleHost.ts#L9)

Hosts site-api Bundles with registration, replacement, and rollback ownership.

## Constructors

### Constructor

> **new BundleHost**(`providerManager`): `BundleHost`

Defined in: [src/Main/API/BundleHost.ts:14](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/API/BundleHost.ts#L14)

Creates an instance of BundleHost.

#### Parameters

##### providerManager

[`ProviderManager`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/)

Coordinates registered Providers and their Bundle ownership.

#### Returns

`BundleHost`

## Properties

### installedBundles

> `private` `readonly` **installedBundles**: `Map`\<`string`, [`BundleDefinition`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/InternalDeclarations/interfaces/BundleDefinition/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/ProviderManager/InternalDeclarations/interfaces/BundleDefinition/"><code>Map&lt;string, BundleDefinition&gt;</code></a></span>

Defined in: [src/Main/API/BundleHost.ts:11](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/API/BundleHost.ts#L11)

Definitions accepted by the API contract and registered in this runtime.

### providerManager

> `private` `readonly` **providerManager**: [`ProviderManager`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/"><code>ProviderManager</code></a></span>

Defined in: [src/Main/API/BundleHost.ts:16](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/API/BundleHost.ts#L16)

Coordinates registered Providers and their Bundle ownership.

## Methods

### install()

> **install**(`bundle`): `void`

Defined in: [src/Main/API/BundleHost.ts:20](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/API/BundleHost.ts#L20)

Validates the API contract and registers one Bundle atomically.

#### Parameters

##### bundle

[`BundleDefinition`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/InternalDeclarations/interfaces/BundleDefinition/)

#### Returns

`void`

***

### replace()

> **replace**(`bundle`): `Promise`\<`void`\>

Defined in: [src/Main/API/BundleHost.ts:59](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/API/BundleHost.ts#L59)

Replaces one Bundle transactionally and restores the previous definition on failure.

#### Parameters

##### bundle

[`BundleDefinition`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/InternalDeclarations/interfaces/BundleDefinition/)

#### Returns

`Promise`\<`void`\>

***

### uninstall()

> **uninstall**(`bundleId`): `Promise`\<\{ `activeSiteId?`: `string`; `activeUrl?`: `string`; \}\>

Defined in: [src/Main/API/BundleHost.ts:44](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/API/BundleHost.ts#L44)

Unloads the Bundle and returns the active Provider state for restoration.

#### Parameters

##### bundleId

`string`

#### Returns

`Promise`\<\{ `activeSiteId?`: `string`; `activeUrl?`: `string`; \}\>
