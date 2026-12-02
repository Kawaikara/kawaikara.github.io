---
title: "NumberInputProps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Renderer"
description: "Describes the number input props contract."
displayPath: "Renderer/View/Preference/NumberInput"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Renderer/View/Preference/NumberInput/interfaces/NumberInputProps.md"
symbolKind: "Interface"
---
Defined in: [src/Renderer/View/Preference/NumberInput.tsx:13](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/NumberInput.tsx#L13)

Describes the number input props contract.

## Extends

- `Omit`\<`InputHTMLAttributes`\<`HTMLInputElement`\>, `"max"` \| `"min"` \| `"onChange"` \| `"size"` \| `"step"` \| `"type"` \| `"value"`\>

## Properties

### containerClassName?

> `readonly` `optional` **containerClassName?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Preference/NumberInput.tsx:19](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/NumberInput.tsx#L19)

The container class name value.

### decrementLabel?

> `readonly` `optional` **decrementLabel?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Preference/NumberInput.tsx:21](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/NumberInput.tsx#L21)

The decrement label value.

***

### description?

> `readonly` `optional` **description?**: `ReactNode`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>ReactNode</code></span>

Defined in: [src/Renderer/View/Preference/NumberInput.tsx:23](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/NumberInput.tsx#L23)

The description value.

***

### incrementLabel?

> `readonly` `optional` **incrementLabel?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Preference/NumberInput.tsx:25](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/NumberInput.tsx#L25)

The increment label value.

***

### label

> `readonly` **label**: `ReactNode`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>ReactNode</code></span>

Defined in: [src/Renderer/View/Preference/NumberInput.tsx:27](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/NumberInput.tsx#L27)

The label value.

***

### layout?

> `readonly` `optional` **layout?**: `"inline"` \| `"stacked"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;inline&quot; | &quot;stacked&quot;</code></span>

Defined in: [src/Renderer/View/Preference/NumberInput.tsx:29](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/NumberInput.tsx#L29)

The layout value.

***

### live?

> `readonly` `optional` **live?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Renderer/View/Preference/NumberInput.tsx:31](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/NumberInput.tsx#L31)

Commits each valid in-range draft while the user types.

***

### max

> `readonly` **max**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Renderer/View/Preference/NumberInput.tsx:33](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/NumberInput.tsx#L33)

The max value.

***

### min

> `readonly` **min**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Renderer/View/Preference/NumberInput.tsx:35](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/NumberInput.tsx#L35)

The min value.

***

### onValueChange

> `readonly` **onValueChange**: (`value`) => `void`
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#void"><code>(value) =&gt; void</code></a></span>

Defined in: [src/Renderer/View/Preference/NumberInput.tsx:37](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/NumberInput.tsx#L37)

Callback used to handle on value change.

#### Parameters

##### value

`number`

#### Returns

`void`

***

### rangeMessage?

> `readonly` `optional` **rangeMessage?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Renderer/View/Preference/NumberInput.tsx:39](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/NumberInput.tsx#L39)

Reject out-of-range drafts with this message instead of silently clamping.

***

### step?

> `readonly` `optional` **step?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Renderer/View/Preference/NumberInput.tsx:41](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/NumberInput.tsx#L41)

The step value.

***

### unit?

> `readonly` `optional` **unit?**: `ReactNode`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>ReactNode</code></span>

Defined in: [src/Renderer/View/Preference/NumberInput.tsx:43](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/NumberInput.tsx#L43)

The unit value.

***

### value

> `readonly` **value**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Renderer/View/Preference/NumberInput.tsx:45](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Renderer/View/Preference/NumberInput.tsx#L45)

The value value.
