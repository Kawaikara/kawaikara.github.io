---
title: "SiteMenuDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "Describes the site menu descriptor contract."
displayPath: "Provider"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Provider/interfaces/SiteMenuDescriptor.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/Provider.ts:40](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L40)

Describes the site menu descriptor contract.

## Properties

### category

> `readonly` **category**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:42](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L42)

The category value.

### icon?

> `readonly` `optional` **icon?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:46](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L46)

The icon value.

***

### order?

> `readonly` `optional` **order?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:44](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L44)

The order value.

***

### ~~panel?~~

> `readonly` `optional` **panel?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:48](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L48)

#### Deprecated

Use panels with an internal PluginView descriptor.

***

### panels?

> `readonly` `optional` **panels?**: readonly [`PluginViewPanelDescriptor`](/api/staging/3.0.0/site-api/Provider/interfaces/PluginViewPanelDescriptor/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/interfaces/PluginViewPanelDescriptor/"><code>readonly PluginViewPanelDescriptor[]</code></a></span>

Defined in: [packages/site-api/src/Provider.ts:50](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Provider.ts#L50)

Panels displayed in the shared PluginView area while this Provider is selected.
