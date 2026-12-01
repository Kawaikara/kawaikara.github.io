---
title: "DisposableStore"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: ../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts:7"
displayPath: "Main/Functional/Bundle/BundleRuntime/InternalDeclarations"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/classes/DisposableStore.md"
symbolKind: "Class"
---
Represents the disposable store.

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

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts:11](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts#L11)

The disposed value.

### items

> `private` `readonly` **items**: `any`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>any</code></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts:9](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts#L9)

The items value.

## Methods

### add()

> **add**\<`T`\>(`item`): `T`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts:13](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts#L13)

Performs the add operation.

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

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts:15](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts#L15)

Clears the operation.

#### Returns

`void`

***

### dispose()

> **dispose**(): `void`

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts:17](https://github.com/fabyday/kawaikara/blob/8d72d56/../../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/Disposable.d.ts#L17)

Releases the operation.

#### Returns

`void`

#### Implementation of

[`Disposable`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/).[`dispose`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/Disposable/#dispose)
