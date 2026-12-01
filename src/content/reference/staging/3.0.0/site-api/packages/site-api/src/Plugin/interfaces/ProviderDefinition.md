---
title: "ProviderDefinition"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Defined in: packages/site-api/src/Plugin.ts:250"
displayPath: "Plugin"
section: "site-api"
sourceRef: "8d72d56"
sourcePath: "packages/site-api/src/Plugin/interfaces/ProviderDefinition.md"
symbolKind: "Interface"
---
One Provider directory and the code loaded from its manifest entry.

## Properties

### localization?

> `readonly` `optional` **localization?**: `Readonly`\<`Record`\<`string`, `Readonly`\<`Record`\<`string`, `string`\>\>\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, Readonly&lt;Record&lt;string, string&gt;&gt;&gt;&gt;</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:256](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L256)

Validated locale messages loaded from descriptors.locale.resource.

### manifest

> `readonly` **manifest**: [`ProviderManifest`](/api/staging/3.0.0/site-api/Plugin/interfaces/ProviderManifest/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Plugin/interfaces/ProviderManifest/"><code>ProviderManifest</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:252](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L252)

The manifest value.

***

### plugins

> `readonly` **plugins**: readonly [`PluginDefinition`](/api/staging/3.0.0/site-api/Plugin/interfaces/PluginDefinition/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Plugin/interfaces/PluginDefinition/"><code>readonly PluginDefinition[]</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:258](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L258)

Plugins physically owned by this Provider and scoped to it.

***

### provider

> `readonly` **provider**: [`ProviderConstructor`](/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderConstructor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/Provider/type-aliases/ProviderConstructor/"><code>ProviderConstructor</code></a></span>

Defined in: [packages/site-api/src/Plugin.ts:254](https://github.com/fabyday/kawaikara/blob/8d72d56/Plugin.ts#L254)

The provider value.
