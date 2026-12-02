---
title: "BundleBrowserProfileDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "A persistent browser profile declared by one Bundle."
displayPath: "Plugin"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Plugin/interfaces/BundleBrowserProfileDescriptor.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/Plugin.ts:37](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L37)

A persistent browser profile declared by one Bundle.

## Properties

### description?

> `readonly` `optional` **description?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:43](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L43)

The description value.

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:39](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L39)

Profile id scoped to the containing Bundle.

***

### name

> `readonly` **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:41](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L41)

The name value.

***

### persistent?

> `readonly` `optional` **persistent?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:45](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L45)

Persistent profiles retain login state across app restarts. Defaults to true.
