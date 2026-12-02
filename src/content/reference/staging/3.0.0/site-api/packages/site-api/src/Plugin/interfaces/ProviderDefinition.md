---
title: "ProviderDefinition"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "One Provider directory and the code loaded from its manifest entry."
displayPath: "Plugin"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Plugin/interfaces/ProviderDefinition.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/Plugin.ts:267](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L267)

One Provider directory and the code loaded from its manifest entry.

## Properties

### localization?

> `readonly` `optional` **localization?**: `Readonly`\<`Record`\<`string`, `Readonly`\<`Record`\<`string`, `string`\>\>\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, Readonly&lt;Record&lt;string, string&gt;&gt;&gt;&gt;</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:273](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L273)

Validated locale messages loaded from descriptors.locale.resource.

### manifest

> `readonly` **manifest**: [`ProviderManifest`](/api/staging/3.0.0/site-api/Plugin/interfaces/ProviderManifest/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Plugin/interfaces/ProviderManifest/"><code>ProviderManifest</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:269](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L269)

The manifest value.

***

### plugins

> `readonly` **plugins**: readonly [`PluginDefinition`](/api/staging/3.0.0/site-api/Plugin/interfaces/PluginDefinition/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Plugin/interfaces/PluginDefinition/"><code>readonly PluginDefinition[]</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:275](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L275)

Plugins physically owned by this Provider and scoped to it.

***

### provider

> `readonly` **provider**: [`ProviderConstructor`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderConstructor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderConstructor/"><code>ProviderConstructor</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:271](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L271)

The provider value.
