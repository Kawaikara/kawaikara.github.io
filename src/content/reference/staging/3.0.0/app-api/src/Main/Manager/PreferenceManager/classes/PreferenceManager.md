---
title: "PreferenceManager"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Coordinates preference behavior."
displayPath: "Main/Manager/PreferenceManager"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Manager/PreferenceManager/classes/PreferenceManager.md"
symbolKind: "Class"
---
Defined in: [src/Main/Manager/PreferenceManager.ts:11](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/PreferenceManager.ts#L11)

Coordinates preference behavior.

## Constructors

### Constructor

> **new PreferenceManager**(`filePath`): `PreferenceManager`

Defined in: [src/Main/Manager/PreferenceManager.ts:18](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/PreferenceManager.ts#L18)

Creates an instance of PreferenceManager.

#### Parameters

##### filePath

`string`

The file path value.

#### Returns

`PreferenceManager`

## Properties

### filePath

> `private` `readonly` **filePath**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Manager/PreferenceManager.ts:20](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/PreferenceManager.ts#L20)

The file path value.

### pendingWrite

> `private` **pendingWrite**: `Promise`\<`void`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · JavaScript</span><a class="type-reference-link" href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise"><code>Promise&lt;void&gt;</code></a></span>

Defined in: [src/Main/Manager/PreferenceManager.ts:15](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/PreferenceManager.ts#L15)

Serializes writes so installation can wait for a complete latest snapshot.

***

### state

> `private` **state**: [`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/) = `DEFAULT_PREFERENCES`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/"><code>PreferenceState</code></a></span>

Defined in: [src/Main/Manager/PreferenceManager.ts:13](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/PreferenceManager.ts#L13)

The state value.

## Methods

### flush()

> **flush**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/PreferenceManager.ts:115](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/PreferenceManager.ts#L115)

Waits for all queued preference writes before the installer exits this process.

#### Returns

`Promise`\<`void`\>

***

### get()

> **get**(): [`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)

Defined in: [src/Main/Manager/PreferenceManager.ts:41](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/PreferenceManager.ts#L41)

Returns the operation.

#### Returns

[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)

***

### load()

> **load**(): `Promise`\<`void`\>

Defined in: [src/Main/Manager/PreferenceManager.ts:24](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/PreferenceManager.ts#L24)

Loads the operation.

#### Returns

`Promise`\<`void`\>

***

### update()

> **update**(`patch`): `Promise`\<[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)\>

Defined in: [src/Main/Manager/PreferenceManager.ts:94](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/PreferenceManager.ts#L94)

Updates the operation.

#### Parameters

##### patch

`unknown`

#### Returns

`Promise`\<[`PreferenceState`](/api/staging/3.0.0/app/Common/IPC/interfaces/PreferenceState/)\>
