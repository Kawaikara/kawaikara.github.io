---
title: "ExternalAppIconCache"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Persistent presentation cache. Icon hashes are independent from permission fingerprints: replacing an icon never grants or resets permissions. Only authenticated peers may update it."
displayPath: "Main/Functional/ExternalApps/ExternalAppIconCache"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/ExternalApps/ExternalAppIconCache/classes/ExternalAppIconCache.md"
symbolKind: "Class"
---
Defined in: [src/Main/Functional/ExternalApps/ExternalAppIconCache.ts:46](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppIconCache.ts#L46)

Persistent presentation cache. Icon hashes are independent from permission fingerprints:
replacing an icon never grants or resets permissions. Only authenticated peers may update it.

## Constructors

### Constructor

> **new ExternalAppIconCache**(`file`, `normalize`): `ExternalAppIconCache`

Defined in: [src/Main/Functional/ExternalApps/ExternalAppIconCache.ts:57](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppIconCache.ts#L57)

#### Parameters

##### file

`string`

Private cache JSON path scoped to this host and connection mode.

##### normalize

(`bytes`) => `Buffer`

Decode pixels and return a metadata-free PNG (native image decoder in production).

#### Returns

`ExternalAppIconCache`

## Properties

### file

> `private` `readonly` **file**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppIconCache.ts:58](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppIconCache.ts#L58)

Private cache JSON path scoped to this host and connection mode.

### normalize

> `private` `readonly` **normalize**: (`bytes`) => `Buffer`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>(bytes) =&gt; Buffer</code></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppIconCache.ts:59](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppIconCache.ts#L59)

Decode pixels and return a metadata-free PNG (native image decoder in production).

#### Parameters

##### bytes

`Buffer`

#### Returns

`Buffer`

***

### ready?

> `private` `optional` **ready?**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppIconCache.ts:52](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppIconCache.ts#L52)

Whether the ready option is enabled.

***

### records

> `private` **records**: `Record`\<`string`, [`ExternalAppIcon`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppIconCache/interfaces/ExternalAppIcon/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppIconCache/interfaces/ExternalAppIcon/"><code>Record&lt;string, ExternalAppIcon&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppIconCache.ts:48](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppIconCache.ts#L48)

The records value.

***

### writes

> `private` **writes**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppIconCache.ts:50](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppIconCache.ts#L50)

The writes value.

## Methods

### load()

> **load**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppIconCache.ts:63](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppIconCache.ts#L63)

Loads bounded, validated cached images; damaged cache entries are requested again.

#### Returns

`Promise`\<`void`\>

***

### needs()

> **needs**(`appId`, `hash`): `Promise`\<`boolean`\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppIconCache.ts:104](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppIconCache.ts#L104)

Compares a startup announcement. Null explicitly removes an icon; omission keeps legacy clients compatible.

#### Parameters

##### appId

`string`

##### hash

`unknown`

#### Returns

`Promise`\<`boolean`\>

***

### persist()

> `private` **persist**(): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppIconCache.ts:138](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppIconCache.ts#L138)

Serializes atomic cache writes; no resource data or credentials are included.

#### Returns

`Promise`\<`void`\>

***

### remove()

> **remove**(`appId`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppIconCache.ts:130](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppIconCache.ts#L130)

Drops cached presentation on unregister or explicit icon removal.

#### Parameters

##### appId

`string`

#### Returns

`Promise`\<`void`\>

***

### snapshot()

> **snapshot**(): `Readonly`\<`Record`\<`string`, `string`\>\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppIconCache.ts:94](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppIconCache.ts#L94)

Returns safe local data URLs for Renderer, without native paths or network requests.

#### Returns

`Readonly`\<`Record`\<`string`, `string`\>\>

***

### update()

> **update**(`appId`, `icon`): `Promise`\<`void`\>

Defined in: [src/Main/Functional/ExternalApps/ExternalAppIconCache.ts:118](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/ExternalApps/ExternalAppIconCache.ts#L118)

Verifies the announced digest and raster bytes before replacing the durable cache.

#### Parameters

##### appId

`string`

##### icon

[`ExternalAppIcon`](/api/staging/3.0.0/app/Main/Functional/ExternalApps/ExternalAppIconCache/interfaces/ExternalAppIcon/)

#### Returns

`Promise`\<`void`\>
