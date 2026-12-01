---
title: "BundleDefinition"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Defined in: packages/site-api/src/Plugin.ts:295"
displayPath: "Plugin"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/Plugin/interfaces/BundleDefinition.md"
symbolKind: "Interface"
---
The only installable extension unit. A Bundle must contain one or more
Providers. Bundle-level Plugins may be global or filtered with providerIds.

## Properties

### apiVersion

> `readonly` **apiVersion**: `1`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>1</code></span>

Defined in: [packages/site-api/src/Plugin.ts:311](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L311)

The API version value.

### browserProfiles?

> `readonly` `optional` **browserProfiles?**: readonly [`BundleBrowserProfileDescriptor`](/api/staging/3.0.0/site-api/Plugin/interfaces/BundleBrowserProfileDescriptor/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Plugin/interfaces/BundleBrowserProfileDescriptor/"><code>readonly BundleBrowserProfileDescriptor[]</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:317](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L317)

The browser profiles value.

***

### description?

> `readonly` `optional` **description?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:303](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L303)

The description value.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:299](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L299)

The ID value.

***

### kind

> `readonly` **kind**: `"bundle"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;bundle&quot;</code></span>

Defined in: [packages/site-api/src/Plugin.ts:297](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L297)

The kind value.

***

### locale?

> `readonly` `optional` **locale?**: [`BundleLocaleDescriptor`](/api/staging/3.0.0/site-api/Plugin/interfaces/BundleLocaleDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Plugin/interfaces/BundleLocaleDescriptor/"><code>BundleLocaleDescriptor</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:315](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L315)

The locale value.

***

### name?

> `readonly` `optional` **name?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:301](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L301)

The name value.

***

### permissions

> `readonly` **permissions**: readonly [`SitePermission`](/api/staging/3.0.0/site-api/Provider/type-aliases/SitePermission/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/type-aliases/SitePermission/"><code>readonly SitePermission[]</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:313](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L313)

The permissions value.

***

### plugins

> `readonly` **plugins**: readonly [`PluginDefinition`](/api/staging/3.0.0/site-api/Plugin/interfaces/PluginDefinition/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Plugin/interfaces/PluginDefinition/"><code>readonly PluginDefinition[]</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:321](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L321)

The plugins value.

***

### providers

> `readonly` **providers**: readonly \[[`ProviderDefinition`](/api/staging/3.0.0/site-api/Plugin/interfaces/ProviderDefinition/), [`ProviderDefinition`](/api/staging/3.0.0/site-api/Plugin/interfaces/ProviderDefinition/)\]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Plugin/interfaces/ProviderDefinition/"><code>readonly [ProviderDefinition, ProviderDefinition]</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:319](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L319)

The providers value.

***

### update?

> `readonly` `optional` **update?**: [`BundleUpdateDefinition`](/api/staging/3.0.0/site-api/Plugin/type-aliases/BundleUpdateDefinition/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Plugin/type-aliases/BundleUpdateDefinition/"><code>BundleUpdateDefinition</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:307](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L307)

The update value.

***

### ~~updateUrl?~~

> `readonly` `optional` **updateUrl?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:309](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L309)

#### Deprecated

Use update instead.

***

### version

> `readonly` **version**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:305](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L305)

The version value.
