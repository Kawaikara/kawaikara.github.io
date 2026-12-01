---
title: "DisposableStore"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Disposable"
description: "Defined in: packages/site-api/src/Disposable.ts:8"
displayPath: "Disposable"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/Disposable/classes/DisposableStore.md"
symbolKind: "Class"
---
Represents the disposable store.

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

Defined in: [packages/site-api/src/Disposable.ts:12](https://github.com/fabyday/kawaikara/blob/8d72d56/Disposable.ts#L12)

The disposed value.

### items

> `private` `readonly` **items**: `Set`\<[`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/"><code>Set&lt;Disposable&gt;</code></a></span>

Defined in: [packages/site-api/src/Disposable.ts:10](https://github.com/fabyday/kawaikara/blob/8d72d56/Disposable.ts#L10)

The items value.

## Methods

### add()

> **add**\<`T`\>(`item`): `T`

Defined in: [packages/site-api/src/Disposable.ts:15](https://github.com/fabyday/kawaikara/blob/8d72d56/Disposable.ts#L15)

Performs the add operation.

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

Defined in: [packages/site-api/src/Disposable.ts:26](https://github.com/fabyday/kawaikara/blob/8d72d56/Disposable.ts#L26)

Clears the operation.

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Defined in: [packages/site-api/src/Disposable.ts:37](https://github.com/fabyday/kawaikara/blob/8d72d56/Disposable.ts#L37)

Releases the operation.

#### Returns

`void`

#### Implementation of

[`Disposable`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/).[`dispose`](/api/staging/3.0.0/site-api/Disposable/interfaces/Disposable/#dispose)
