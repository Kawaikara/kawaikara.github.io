---
title: "DescriptiveSelectProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Describes the descriptive select props contract."
displayPath: "Renderer/View/Preference/DescriptiveSelect"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Renderer/View/Preference/DescriptiveSelect/interfaces/DescriptiveSelectProps.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/Preference/DescriptiveSelect.tsx:21](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/DescriptiveSelect.tsx#L21)

Describes the descriptive select props contract.

## Properties

### description?

> `readonly` `optional` **description?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Preference/DescriptiveSelect.tsx:25](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/DescriptiveSelect.tsx#L25)

The description value.

### disabled?

> `readonly` `optional` **disabled?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Renderer/View/Preference/DescriptiveSelect.tsx:23](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/DescriptiveSelect.tsx#L23)

Whether the disabled option is enabled.

***

### label

> `readonly` **label**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Preference/DescriptiveSelect.tsx:27](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/DescriptiveSelect.tsx#L27)

The label value.

***

### onValueChange

> `readonly` **onValueChange**: (`value`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(value) =&gt; void</code></a></span>

Defined in: [src/Renderer/View/Preference/DescriptiveSelect.tsx:33](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/DescriptiveSelect.tsx#L33)

Callback used to handle on value change.

#### Parameters

##### value

`string`

#### Returns

`void`

***

### options

> `readonly` **options**: readonly [`DescriptiveSelectOption`](/api/staging/3.0.0/app/Renderer/View/Preference/DescriptiveSelect/interfaces/DescriptiveSelectOption/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Renderer/View/Preference/DescriptiveSelect/interfaces/DescriptiveSelectOption/"><code>readonly DescriptiveSelectOption[]</code></a></span>

Defined in: [src/Renderer/View/Preference/DescriptiveSelect.tsx:29](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/DescriptiveSelect.tsx#L29)

The options value.

***

### value

> `readonly` **value**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Preference/DescriptiveSelect.tsx:31](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/DescriptiveSelect.tsx#L31)

The value value.
