---
title: "DragDropManager"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Routes OS file drops without coupling preload/IPC to any Provider ID."
displayPath: "Main/Manager/DragDropManager"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Manager/DragDropManager/classes/DragDropManager.md"
symbolKind: "Class"
---
Defined in: [src/Main/Manager/DragDropManager.ts:21](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/DragDropManager.ts#L21)

Routes OS file drops without coupling preload/IPC to any Provider ID.

## Constructors

### Constructor

> **new DragDropManager**(): `DragDropManager`

#### Returns

`DragDropManager`

## Properties

### pending

> `private` **pending**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Main/Manager/DragDropManager.ts:25](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/DragDropManager.ts#L25)

Prevents overlapping gestures from starting competing native players.

### registrations

> `private` `readonly` **registrations**: `Map`\<`string`, [`RegisteredFileDrop`](/api/staging/3.0.0/app/Main/Manager/DragDropManager/interfaces/RegisteredFileDrop/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Manager/DragDropManager/interfaces/RegisteredFileDrop/"><code>Map&lt;string, RegisteredFileDrop&gt;</code></a></span>

Defined in: [src/Main/Manager/DragDropManager.ts:23](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/DragDropManager.ts#L23)

Registrations live as long as their Bundle, not the active page.

## Methods

### openFiles()

> **openFiles**(`value`, `getActiveProvider`, `execute`): `Promise`\<[`FileDropResult`](/api/staging/3.0.0/app/Common/DragDrop/type-aliases/FileDropResult/)\>

Defined in: [src/Main/Manager/DragDropManager.ts:49](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/DragDropManager.ts#L49)

Validates once on drop, resolves candidates, and invokes exactly one route.

#### Parameters

##### value

`unknown`

##### getActiveProvider

() => `string` \| `undefined`

##### execute

(`registration`, `paths`) => `Promise`\<`boolean`\>

#### Returns

`Promise`\<[`FileDropResult`](/api/staging/3.0.0/app/Common/DragDrop/type-aliases/FileDropResult/)\>

***

### registerProvider()

> **registerProvider**(`metadata`): `void`

Defined in: [src/Main/Manager/DragDropManager.ts:28](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/DragDropManager.ts#L28)

Registers a validated Provider after the whole Bundle passed staging.

#### Parameters

##### metadata

[`ProviderMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderMetadata/)

#### Returns

`void`

***

### unregisterProvider()

> **unregisterProvider**(`providerId`): `void`

Defined in: [src/Main/Manager/DragDropManager.ts:44](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Manager/DragDropManager.ts#L44)

Removes an owner during Bundle rollback, removal, or development reload.

#### Parameters

##### providerId

`string`

#### Returns

`void`
