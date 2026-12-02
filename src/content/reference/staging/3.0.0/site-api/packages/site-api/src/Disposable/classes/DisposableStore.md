---
title: "DisposableStore"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Disposable"
description: "Owns a set of disposable resources. clear() releases current entries while allowing reuse; dispose() permanently closes the store and makes later additions dispose immediately."
displayPath: "Disposable"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Disposable/classes/DisposableStore.md"
symbolKind: "Class"
---
Defined in: [packages/site-api/src/Disposable.ts:18](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Disposable.ts#L18)

Owns a set of disposable resources. clear() releases current entries while
allowing reuse; dispose() permanently closes the store and makes later additions
dispose immediately.

## Implements

- [`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)

## Constructors

### Constructor

> **new DisposableStore**(): `DisposableStore`

#### Returns

`DisposableStore`

## Properties

### disposed

> `private` **disposed**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) = `false`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/site-api/src/Disposable.ts:22](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Disposable.ts#L22)

The disposed value.

### items

> `private` `readonly` **items**: `Set`\<[`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/"><code>Set&lt;Disposable&gt;</code></a></span>

Defined in: [packages/site-api/src/Disposable.ts:20](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Disposable.ts#L20)

The items value.

## Methods

### add()

> **add**\<`T`\>(`item`): `T`

Defined in: [packages/site-api/src/Disposable.ts:29](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Disposable.ts#L29)

Track a resource and return the same object. Adding after store disposal
releases it immediately. The Set deduplicates object identity; disposal errors
propagate to the caller.

#### Type Parameters

##### T

`T` *extends* [`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)

#### Parameters

##### item

`T`

#### Returns

`T`

***

### clear()

> **clear**(): `void`

Defined in: [packages/site-api/src/Disposable.ts:44](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Disposable.ts#L44)

Dispose entries in insertion order, removing each attempted entry even if it
throws. A disposal exception stops this pass and propagates; remaining entries
stay tracked. The store remains open for reuse.

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Defined in: [packages/site-api/src/Disposable.ts:59](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Disposable.ts#L59)

Permanently mark this store disposed, then clear its resources. Repeated calls
return immediately. If a child throws, later children are not retried by another
dispose(); handle child cleanup failures where the resources are implemented.

#### Returns

`void`

#### Implementation of

[`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/).[`dispose`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/#dispose)
