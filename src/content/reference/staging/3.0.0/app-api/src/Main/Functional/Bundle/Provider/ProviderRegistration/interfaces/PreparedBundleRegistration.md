---
title: "PreparedBundleRegistration"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Fully validated data; only the manager commits it to the live registry."
displayPath: "Main/Functional/Bundle/Provider/ProviderRegistration"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderRegistration/interfaces/PreparedBundleRegistration.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Bundle/Provider/ProviderRegistration.ts:31](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderRegistration.ts#L31)

Fully validated data; only the manager commits it to the live registry.

## Properties

### bundle

> `readonly` **bundle**: [`RegisteredBundle`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredBundle/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredBundle/"><code>RegisteredBundle</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderRegistration.ts:39](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderRegistration.ts#L39)

Validated Bundle record and browser profiles.

### composedProviders

> `readonly` **composedProviders**: readonly [`RegisteredProvider`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredProvider/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredProvider/"><code>readonly RegisteredProvider[]</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderRegistration.ts:33](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderRegistration.ts#L33)

Provider metadata after composing existing and incoming Plugin settings.

***

### plugins

> `readonly` **plugins**: readonly [`RegisteredRuntimePlugin`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredRuntimePlugin/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredRuntimePlugin/"><code>readonly RegisteredRuntimePlugin[]</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderRegistration.ts:37](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderRegistration.ts#L37)

Newly registered Plugins.

***

### providers

> `readonly` **providers**: readonly [`RegisteredProvider`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredProvider/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredProvider/"><code>readonly RegisteredProvider[]</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderRegistration.ts:35](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/Provider/ProviderRegistration.ts#L35)

Newly registered Providers, used for drop discovery.
