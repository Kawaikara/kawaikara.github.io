---
title: "ManagerToken\\"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Defined in: src/Main/DependencyInjection/ManagerContainer.ts:2"
displayPath: "Main/DependencyInjection/ManagerContainer"
section: "app-api"
sourceRef: "8d72d56"
sourcePath: "src/Main/DependencyInjection/ManagerContainer/interfaces/ManagerToken.md"
symbolKind: "Interface"
---
Describes the manager token contract.

## Type Parameters

### T

`T`

## Properties

### key

> `readonly` **key**: [`symbol`](https://www.typescriptlang.org/docs/handbook/symbols.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/symbols.html"><code>symbol</code></a></span>

Defined in: [src/Main/DependencyInjection/ManagerContainer.ts:4](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/DependencyInjection/ManagerContainer.ts#L4)

The key value.

### managerType?

> `readonly` `optional` **managerType?**: (`manager`) => `T`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>(manager) =&gt; T</code></span>

Defined in: [src/Main/DependencyInjection/ManagerContainer.ts:8](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/DependencyInjection/ManagerContainer.ts#L8)

Callback used to handle manager type.

#### Parameters

##### manager

`T`

#### Returns

`T`

***

### name

> `readonly` **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/DependencyInjection/ManagerContainer.ts:6](https://github.com/fabyday/kawaikara/blob/8d72d56/Main/DependencyInjection/ManagerContainer.ts#L6)

The name value.
