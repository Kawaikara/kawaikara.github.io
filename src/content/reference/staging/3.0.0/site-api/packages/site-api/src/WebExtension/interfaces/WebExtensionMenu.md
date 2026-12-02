---
title: "WebExtensionMenu"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "Declarative DOM descriptor interpreted by the generic browser adapter."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/WebExtension/interfaces/WebExtensionMenu.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/WebExtension.ts:64](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L64)

Declarative DOM descriptor interpreted by the generic browser adapter.

## Properties

### buttonClass?

> `readonly` `optional` **buttonClass?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:94](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L94)

Optional button styling.

### close?

> `readonly` `optional` **close?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:80](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L80)

Optional current-menu ancestor, at most two levels up. The adapter validates size, contents and ownership before temporarily hiding it.

***

### contentClass?

> `readonly` `optional` **contentClass?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:92](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L92)

Optional content styling.

***

### event

> `readonly` **event**: `"contextmenu"` \| `"click"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;contextmenu&quot; | &quot;click&quot;</code></span>

Defined in: [packages/site-api/src/WebExtension.ts:68](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L68)

Trusted page event that requests insertion.

***

### iconClass?

> `readonly` `optional` **iconClass?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:88](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L88)

Optional icon styling.

***

### iconText?

> `readonly` `optional` **iconText?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:86](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L86)

Optional plain-text icon supplied by the Provider.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:66](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L66)

Stable recipe identity within the Provider.

***

### itemClass

> `readonly` **itemClass**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:84](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L84)

Class names attached only to new nodes.

***

### items

> `readonly` **items**: readonly [`WebExtensionItem`](/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionItem/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/WebExtension/interfaces/WebExtensionItem/"><code>readonly WebExtensionItem[]</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:72](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L72)

Ordered, explicitly declared menu entries.

***

### labelClass?

> `readonly` `optional` **labelClass?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:90](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L90)

Optional label styling.

***

### layout

> `readonly` **layout**: `"menu-item"` \| `"button-list"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;menu-item&quot; | &quot;button-list&quot;</code></span>

Defined in: [packages/site-api/src/WebExtension.ts:82](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L82)

Browser-packaged rendering primitives, never remotely executable HTML.

***

### placement?

> `readonly` `optional` **placement?**: `"prepend"` \| `"append"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;prepend&quot; | &quot;append&quot;</code></span>

Defined in: [packages/site-api/src/WebExtension.ts:74](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L74)

Insertion at the beginning or end of the target.

***

### requireVideo?

> `readonly` `optional` **requireVideo?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:70](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L70)

Whether the trigger region must contain a video.

***

### target

> `readonly` **target**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:78](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L78)

Container receiving newly constructed nodes.

***

### trigger

> `readonly` **trigger**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/WebExtension.ts:76](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L76)

Closest matching region around the event target.
