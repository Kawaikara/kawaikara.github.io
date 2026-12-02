---
title: "BundleDefinition"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "The installable extension unit. Contains Providers, root Plugins, or both; at least one is required. Root Plugins can extend Providers from other Bundles through providerIds, or apply to all Providers when no targets are declared."
displayPath: "Plugin"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Plugin/interfaces/BundleDefinition.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/Plugin.ts:315](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L315)

The installable extension unit. Contains Providers, root Plugins, or both;
at least one is required. Root Plugins can extend Providers from other Bundles
through providerIds, or apply to all Providers when no targets are declared.

## Properties

### apiVersion

> `readonly` **apiVersion**: `1`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>1</code></span>

Defined in: [packages/site-api/src/Plugin.ts:331](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L331)

The API version value.

### browserProfiles?

> `readonly` `optional` **browserProfiles?**: readonly [`BundleBrowserProfileDescriptor`](/api/staging/3.0.0/site-api/Plugin/interfaces/BundleBrowserProfileDescriptor/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Plugin/interfaces/BundleBrowserProfileDescriptor/"><code>readonly BundleBrowserProfileDescriptor[]</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:337](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L337)

The browser profiles value.

***

### description?

> `readonly` `optional` **description?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:323](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L323)

The description value.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:319](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L319)

The ID value.

***

### kind

> `readonly` **kind**: `"bundle"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;bundle&quot;</code></span>

Defined in: [packages/site-api/src/Plugin.ts:317](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L317)

The kind value.

***

### locale?

> `readonly` `optional` **locale?**: [`BundleLocaleDescriptor`](/api/staging/3.0.0/site-api/Plugin/interfaces/BundleLocaleDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Plugin/interfaces/BundleLocaleDescriptor/"><code>BundleLocaleDescriptor</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:335](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L335)

The locale value.

***

### name?

> `readonly` `optional` **name?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:321](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L321)

The name value.

***

### permissions

> `readonly` **permissions**: readonly [`SitePermission`](/api/staging/3.0.0/site-api/Provider/type-aliases/SitePermission/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/type-aliases/SitePermission/"><code>readonly SitePermission[]</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:333](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L333)

The permissions value.

***

### plugins

> `readonly` **plugins**: readonly [`PluginDefinition`](/api/staging/3.0.0/site-api/Plugin/interfaces/PluginDefinition/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Plugin/interfaces/PluginDefinition/"><code>readonly PluginDefinition[]</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:341](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L341)

The plugins value.

***

### providers

> `readonly` **providers**: readonly [`ProviderDefinition`](/api/staging/3.0.0/site-api/Plugin/interfaces/ProviderDefinition/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Plugin/interfaces/ProviderDefinition/"><code>readonly ProviderDefinition[]</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:339](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L339)

The providers value.

***

### update?

> `readonly` `optional` **update?**: [`BundleUpdateDefinition`](/api/staging/3.0.0/site-api/Plugin/type-aliases/BundleUpdateDefinition/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Plugin/type-aliases/BundleUpdateDefinition/"><code>BundleUpdateDefinition</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:327](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L327)

The update value.

***

### ~~updateUrl?~~

> `readonly` `optional` **updateUrl?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:329](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L329)

#### Deprecated

Use update instead.

***

### version

> `readonly` **version**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:325](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L325)

The version value.
