---
title: "ProviderRegistrationRegistry"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Read-only registration state used to validate an entire Bundle before commit."
displayPath: "Main/Functional/Bundle/Provider/ProviderRegistration"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Bundle/Provider/ProviderRegistration/interfaces/ProviderRegistrationRegistry.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Bundle/Provider/ProviderRegistration.ts:19](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Provider/ProviderRegistration.ts#L19)

Read-only registration state used to validate an entire Bundle before commit.

## Properties

### browserProfiles

> `readonly` **browserProfiles**: `ReadonlyMap`\<`string`, [`BrowserProfileInfo`](/api/staging/3.0.0/app/Common/IPC/interfaces/BrowserProfileInfo/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/IPC/interfaces/BrowserProfileInfo/"><code>ReadonlyMap&lt;string, BrowserProfileInfo&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderRegistration.ts:27](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Provider/ProviderRegistration.ts#L27)

Existing Bundle-owned browser profiles.

### bundles

> `readonly` **bundles**: `ReadonlyMap`\<`string`, [`RegisteredBundle`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredBundle/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredBundle/"><code>ReadonlyMap&lt;string, RegisteredBundle&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderRegistration.ts:23](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Provider/ProviderRegistration.ts#L23)

Existing Bundle definitions.

***

### plugins

> `readonly` **plugins**: `ReadonlyMap`\<`string`, [`RegisteredRuntimePlugin`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredRuntimePlugin/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredRuntimePlugin/"><code>ReadonlyMap&lt;string, RegisteredRuntimePlugin&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderRegistration.ts:25](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Provider/ProviderRegistration.ts#L25)

Existing Plugin definitions.

***

### sites

> `readonly` **sites**: `ReadonlyMap`\<`string`, [`RegisteredProvider`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredProvider/)\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredProvider/"><code>ReadonlyMap&lt;string, RegisteredProvider&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/ProviderRegistration.ts:21](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Provider/ProviderRegistration.ts#L21)

Existing Provider definitions.
