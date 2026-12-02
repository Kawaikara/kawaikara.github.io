---
title: "DisposableStore"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Owns a set of disposable resources. clear() releases current entries while allowing reuse; dispose() permanently closes the store and makes later additions dispose immediately."
displayPath: "Main/Functional/Bundle/BundleRuntime/InternalDeclarations"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/classes/DisposableStore.md"
symbolKind: "Class"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts:17](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts#L17)

Owns a set of disposable resources. clear() releases current entries while
allowing reuse; dispose() permanently closes the store and makes later additions
dispose immediately.

## Implements

- [`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/)

## Constructors

### Constructor

> **new DisposableStore**(): `DisposableStore`

#### Returns

`DisposableStore`

## Properties

### disposed

> `private` **disposed**: `any`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>any</code></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts:21](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts#L21)

The disposed value.

### items

> `private` `readonly` **items**: `any`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>any</code></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts:19](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts#L19)

The items value.

## Methods

### add()

> **add**\<`T`\>(`item`): `T`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts:27](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts#L27)

Track a resource and return the same object. Adding after store disposal
releases it immediately. The Set deduplicates object identity; disposal errors
propagate to the caller.

#### Type Parameters

##### T

`T` *extends* [`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/)

#### Parameters

##### item

`T`

#### Returns

`T`

***

### clear()

> **clear**(): `void`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts:33](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts#L33)

Dispose entries in insertion order, removing each attempted entry even if it
throws. A disposal exception stops this pass and propagates; remaining entries
stay tracked. The store remains open for reuse.

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts:39](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts#L39)

Permanently mark this store disposed, then clear its resources. Repeated calls
return immediately. If a child throws, later children are not retried by another
dispose(); handle child cleanup failures where the resources are implemented.

#### Returns

`void`

#### Implementation of

[`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/).[`dispose`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/#dispose)
