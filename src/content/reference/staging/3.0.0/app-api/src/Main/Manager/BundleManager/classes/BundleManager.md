---
title: "BundleManager"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Coordinates bundle behavior."
displayPath: "Main/Manager/BundleManager"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Manager/BundleManager/classes/BundleManager.md"
symbolKind: "Class"
---
Defined in: [src/Main/Manager/BundleManager.ts:48](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L48)

Coordinates bundle behavior.

## Constructors

### Constructor

> **new BundleManager**(`providerManager`, `bundleDirectoryPath`): `BundleManager`

Defined in: [src/Main/Manager/BundleManager.ts:70](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L70)

Creates an instance of BundleManager.

#### Parameters

##### providerManager

[`ProviderManager`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/)

Coordinates registered Providers and their Bundle ownership.

##### bundleDirectoryPath

`string`

The bundle directory path value.

#### Returns

`BundleManager`

## Properties

### activatedBundleIds

> `private` `readonly` **activatedBundleIds**: `Set`\<`string`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set"><code>Set&lt;string&gt;</code></a></span>

Defined in: [src/Main/Manager/BundleManager.ts:56](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L56)

The activated bundle IDs value.

### bundledDefinitions

> `private` `readonly` **bundledDefinitions**: `Map`\<`string`, [`BundleDefinition`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/InternalDeclarations/interfaces/BundleDefinition/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/ProviderManager/InternalDeclarations/interfaces/BundleDefinition/"><code>Map&lt;string, BundleDefinition&gt;</code></a></span>

Defined in: [src/Main/Manager/BundleManager.ts:54](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L54)

The bundled definitions value.

***

### bundleDirectoryPath

> `private` `readonly` **bundleDirectoryPath**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Manager/BundleManager.ts:74](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L74)

The bundle directory path value.

***

### developmentOperationChain

> `private` **developmentOperationChain**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Manager/BundleManager.ts:67](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L67)

The development operation chain value.

***

### developmentOwners

> `private` `readonly` **developmentOwners**: `Map`\<`string`, `string`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map"><code>Map&lt;string, string&gt;</code></a></span>

Defined in: [src/Main/Manager/BundleManager.ts:65](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L65)

The development owners value.

***

### developmentRoots

> `private` `readonly` **developmentRoots**: `Map`\<`string`, `string`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map"><code>Map&lt;string, string&gt;</code></a></span>

Defined in: [src/Main/Manager/BundleManager.ts:63](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L63)

The development roots value.

***

### host

> `private` `readonly` **host**: [`BundleHost`](/api/staging/3.0.0/app/Main/API/BundleHost/classes/BundleHost/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/API/BundleHost/classes/BundleHost/"><code>BundleHost</code></a></span>

Defined in: [src/Main/Manager/BundleManager.ts:50](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L50)

The host value.

***

### providerManager

> `private` `readonly` **providerManager**: [`ProviderManager`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/ProviderManager/classes/ProviderManager/"><code>ProviderManager</code></a></span>

Defined in: [src/Main/Manager/BundleManager.ts:72](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L72)

Coordinates registered Providers and their Bundle ownership.

***

### records

> `private` `readonly` **records**: `Map`\<`string`, [`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/"><code>Map&lt;string, BundleInfo&gt;</code></a></span>

Defined in: [src/Main/Manager/BundleManager.ts:52](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L52)

The records value.

***

### updateDefinitions

> `private` `readonly` **updateDefinitions**: `Map`\<`string`, [`BundleUpdateDefinition`](/api/staging/3.0.0/app/Main/Manager/BundleManager/InternalDeclarations/type-aliases/BundleUpdateDefinition/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/BundleManager/InternalDeclarations/type-aliases/BundleUpdateDefinition/"><code>Map&lt;string, BundleUpdateDefinition&gt;</code></a></span>

Defined in: [src/Main/Manager/BundleManager.ts:58](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L58)

The update definitions value.

## Methods

### activateDevelopmentBundle()

> **activateDevelopmentBundle**(`rootPath`, `ownerId`, `expectedBundleId?`): `Promise`\<[`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)\>

Defined in: [src/Main/Manager/BundleManager.ts:137](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L137)

Validates and activates one immutable local development revision.

#### Parameters

##### rootPath

`string`

##### ownerId

`string`

##### expectedBundleId?

`string`

#### Returns

`Promise`\<[`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)\>

***

### activateDevelopmentBundleRevision()

> `private` **activateDevelopmentBundleRevision**(`rootPath`, `ownerId`, `expectedBundleId?`): `Promise`\<[`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)\>

Defined in: [src/Main/Manager/BundleManager.ts:152](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L152)

Performs the activate development bundle revision operation.

#### Parameters

##### rootPath

`string`

##### ownerId

`string`

##### expectedBundleId?

`string`

#### Returns

`Promise`\<[`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)\>

***

### detachDevelopmentBundle()

> **detachDevelopmentBundle**(`id`, `restoreFallback?`, `ownerId?`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/BundleManager.ts:208](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L208)

Detaches the development bundle.

#### Parameters

##### id

`string`

##### restoreFallback?

`boolean` = `true`

##### ownerId?

`string`

#### Returns

`Promise`\<`void`\>

***

### detachDevelopmentBundleRevision()

> `private` **detachDevelopmentBundleRevision**(`id`, `restoreFallback`, `ownerId?`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/BundleManager.ts:219](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L219)

Detaches the development bundle revision.

#### Parameters

##### id

`string`

##### restoreFallback

`boolean`

##### ownerId?

`string`

#### Returns

`Promise`\<`void`\>

***

### enqueueDevelopmentOperation()

> `private` **enqueueDevelopmentOperation**\<`T`\>(`operation`): `Promise`\<`T`\>

Defined in: [src/Main/Manager/BundleManager.ts:245](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L245)

Performs the enqueue development operation operation.

#### Type Parameters

##### T

`T`

#### Parameters

##### operation

() => `Promise`\<`T`\>

#### Returns

`Promise`\<`T`\>

***

### installBundled()

> **installBundled**(`bundle`): `void`

Defined in: [src/Main/Manager/BundleManager.ts:80](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L80)

Installs the bundled.

#### Parameters

##### bundle

[`BundleDefinition`](/api/staging/3.0.0/app/Main/Manager/ProviderManager/InternalDeclarations/interfaces/BundleDefinition/)

#### Returns

`void`

***

### installFromDialog()

> **installFromDialog**(`locale`): `Promise`\<[`BundleInstallResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/BundleInstallResult/)\>

Defined in: [src/Main/Manager/BundleManager.ts:260](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L260)

Installs the from dialog.

#### Parameters

##### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

#### Returns

`Promise`\<[`BundleInstallResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/BundleInstallResult/)\>

***

### list()

> **list**(): [`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)[]

Defined in: [src/Main/Manager/BundleManager.ts:123](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L123)

Lists the operation.

#### Returns

[`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)[]

***

### loadInstalled()

> **loadInstalled**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/BundleManager.ts:95](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L95)

Loads the installed.

#### Returns

`Promise`\<`void`\>

***

### loadInstalledDirectory()

> `private` **loadInstalledDirectory**(`rootPath`, `directoryName`): `Promise`\<`void`\>

Defined in: [src/Main/Manager/BundleManager.ts:528](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L528)

Loads the installed directory.

#### Parameters

##### rootPath

`string`

##### directoryName

`string`

#### Returns

`Promise`\<`void`\>

***

### remove()

> **remove**(`id`, `locale`): `Promise`\<[`BundleRemoveResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/BundleRemoveResult/)\>

Defined in: [src/Main/Manager/BundleManager.ts:473](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L473)

Removes the operation.

#### Parameters

##### id

`string`

##### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

#### Returns

`Promise`\<[`BundleRemoveResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/BundleRemoveResult/)\>

***

### requireBundle()

> `private` **requireBundle**(`id`): [`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)

Defined in: [src/Main/Manager/BundleManager.ts:512](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L512)

Performs the require bundle operation.

#### Parameters

##### id

`string`

#### Returns

[`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)

***

### requireUserBundle()

> `private` **requireUserBundle**(`id`): [`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)

Defined in: [src/Main/Manager/BundleManager.ts:503](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L503)

Performs the require user bundle operation.

#### Parameters

##### id

`string`

#### Returns

[`BundleInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BundleInfo/)

***

### setUpdateDefinition()

> `private` **setUpdateDefinition**(`id`, `definition`): `void`

Defined in: [src/Main/Manager/BundleManager.ts:519](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L519)

Sets the update definition.

#### Parameters

##### id

`string`

##### definition

[`BundleUpdateDefinition`](/api/staging/3.0.0/app/Main/Manager/BundleManager/InternalDeclarations/type-aliases/BundleUpdateDefinition/) \| `undefined`

#### Returns

`void`

***

### update()

> **update**(`id`, `locale`): `Promise`\<[`BundleUpdateResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/BundleUpdateResult/)\>

Defined in: [src/Main/Manager/BundleManager.ts:370](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/BundleManager.ts#L370)

Updates the operation.

#### Parameters

##### id

`string`

##### locale

[`AppLocale`](/api/staging/3.0.0/app/Common/IPC/type-aliases/AppLocale/)

#### Returns

`Promise`\<[`BundleUpdateResult`](/api/staging/3.0.0/app/Common/IPC/type-aliases/BundleUpdateResult/)\>
