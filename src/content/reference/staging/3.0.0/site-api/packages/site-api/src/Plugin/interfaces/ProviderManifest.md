---
title: "ProviderManifest"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Defined in: packages/site-api/src/Plugin.ts:198"
displayPath: "Plugin"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/Plugin/interfaces/ProviderManifest.md"
symbolKind: "Interface"
---
Filesystem metadata owned by one Provider directory.

## Properties

### apiVersion

> `readonly` **apiVersion**: `1`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>1</code></span>

Defined in: [packages/site-api/src/Plugin.ts:210](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L210)

The API version value.

### description?

> `readonly` `optional` **description?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:206](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L206)

The description value.

***

### descriptors

> `readonly` **descriptors**: [`ProviderManifestDescriptors`](/api/staging/3.0.0/site-api/Plugin/type-aliases/ProviderManifestDescriptors/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Plugin/type-aliases/ProviderManifestDescriptors/"><code>ProviderManifestDescriptors</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:216](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L216)

Static Provider metadata kept out of the executable class.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:202](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L202)

The ID value.

***

### main

> `readonly` **main**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:212](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L212)

Compiled JavaScript entry relative to the Provider directory.

***

### name

> `readonly` **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:204](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L204)

The name value.

***

### permissions

> `readonly` **permissions**: readonly [`SitePermission`](/api/staging/3.0.0/site-api/Provider/type-aliases/SitePermission/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/type-aliases/SitePermission/"><code>readonly SitePermission[]</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:214](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L214)

Provider capabilities; each entry must also be granted by the Bundle.

***

### plugins?

> `readonly` `optional` **plugins?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:218](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L218)

Plugin directories relative to this Provider directory.

***

### schemaVersion

> `readonly` **schemaVersion**: `1`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>1</code></span>

Defined in: [packages/site-api/src/Plugin.ts:200](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L200)

The schema version value.

***

### version

> `readonly` **version**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:208](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L208)

The version value.
