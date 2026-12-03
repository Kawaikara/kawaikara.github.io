---
title: "ProviderCatalogContext"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Read-only data required to project registry state for application consumers."
displayPath: "Main/Functional/Bundle/Provider/ProviderCatalog"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderCatalog/interfaces/ProviderCatalogContext.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Bundle/Provider/ProviderCatalog.ts:26](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderCatalog.ts#L26)

Read-only data required to project registry state for application consumers.

## Properties

### currentSiteId?

> `readonly` `optional` **currentSiteId?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderCatalog.ts:34](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderCatalog.ts#L34)

The currently activated Provider, if any.

### plugins

> `readonly` **plugins**: readonly [`RegisteredRuntimePlugin`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredRuntimePlugin/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredRuntimePlugin/"><code>readonly RegisteredRuntimePlugin[]</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderCatalog.ts:30](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderCatalog.ts#L30)

Registered Plugin scopes and descriptors.

***

### pluginStates

> `readonly` **pluginStates**: readonly [`PluginRuntimeState`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderCatalog/InternalDeclarations/interfaces/PluginRuntimeState/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/ProviderCatalog/InternalDeclarations/interfaces/PluginRuntimeState/"><code>readonly PluginRuntimeState[]</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderCatalog.ts:36](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderCatalog.ts#L36)

Captured runtime states for the current Provider.

***

### providers

> `readonly` **providers**: readonly [`RegisteredProvider`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredProvider/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredProvider/"><code>readonly RegisteredProvider[]</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderCatalog.ts:28](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderCatalog.ts#L28)

Registered Provider metadata; constructors are never instantiated by catalog readers.

***

### settings

> `readonly` **settings**: `Readonly`\<`Record`\<`string`, [`ProviderSettings`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderSettings/)\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/ProviderSettings/"><code>Readonly&lt;Record&lt;string, ProviderSettings&gt;&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderCatalog.ts:32](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderCatalog.ts#L32)

Persisted settings used to resolve enabled flags.
