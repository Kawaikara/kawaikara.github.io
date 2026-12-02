---
title: "MultiSelectFilterProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Describes the multi-select filter props contract."
displayPath: "Renderer/Component/MultiSelectFilter"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Renderer/Component/MultiSelectFilter/interfaces/MultiSelectFilterProps.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/Component/MultiSelectFilter.tsx:23](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/Component/MultiSelectFilter.tsx#L23)

Describes the multi-select filter props contract.

## Properties

### clearAllLabel

> `readonly` **clearAllLabel**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/Component/MultiSelectFilter.tsx:35](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/Component/MultiSelectFilter.tsx#L35)

The clear all action label.

### disabled?

> `readonly` `optional` **disabled?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Renderer/Component/MultiSelectFilter.tsx:25](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/Component/MultiSelectFilter.tsx#L25)

Whether user interaction is disabled.

***

### label

> `readonly` **label**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/Component/MultiSelectFilter.tsx:27](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/Component/MultiSelectFilter.tsx#L27)

The visible filter label.

***

### onChange

> `readonly` **onChange**: (`selected`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(selected) =&gt; void</code></a></span>

Defined in: [src/Renderer/Component/MultiSelectFilter.tsx:37](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/Component/MultiSelectFilter.tsx#L37)

Callback used when the selection changes.

#### Parameters

##### selected

`ReadonlySet`\<`string`\>

#### Returns

`void`

***

### options

> `readonly` **options**: readonly [`MultiSelectFilterOption`](/api/staging/3.0.0/app/Renderer/Component/MultiSelectFilter/interfaces/MultiSelectFilterOption/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Renderer/Component/MultiSelectFilter/interfaces/MultiSelectFilterOption/"><code>readonly MultiSelectFilterOption[]</code></a></span>

Defined in: [src/Renderer/Component/MultiSelectFilter.tsx:29](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/Component/MultiSelectFilter.tsx#L29)

The available options.

***

### selectAllLabel

> `readonly` **selectAllLabel**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/Component/MultiSelectFilter.tsx:33](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/Component/MultiSelectFilter.tsx#L33)

The select all action label.

***

### selected

> `readonly` **selected**: `ReadonlySet`\<`string`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>ReadonlySet&lt;string&gt;</code></a></span>

Defined in: [src/Renderer/Component/MultiSelectFilter.tsx:31](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/Component/MultiSelectFilter.tsx#L31)

The selected option values.
