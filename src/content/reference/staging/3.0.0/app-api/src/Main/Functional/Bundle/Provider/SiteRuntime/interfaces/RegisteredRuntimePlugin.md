---
title: "RegisteredRuntimePlugin"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the registered runtime plugin contract."
displayPath: "Main/Functional/Bundle/Provider/SiteRuntime"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredRuntimePlugin.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Bundle/Provider/SiteRuntime.ts:42](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Provider/SiteRuntime.ts#L42)

Describes the registered runtime plugin contract.

## Properties

### bundleId

> `readonly` **bundleId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/SiteRuntime.ts:44](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Provider/SiteRuntime.ts#L44)

The bundle ID value.

### constructor

> `readonly` **constructor**: [`PluginConstructor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/PluginConstructor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/PluginConstructor/"><code>PluginConstructor</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/SiteRuntime.ts:46](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Provider/SiteRuntime.ts#L46)

The function Object() { [native code] } value.

***

### metadata

> `readonly` **metadata**: [`PluginMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/InternalDeclarations/interfaces/PluginMetadata/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/InternalDeclarations/interfaces/PluginMetadata/"><code>PluginMetadata</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/SiteRuntime.ts:48](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Provider/SiteRuntime.ts#L48)

The metadata value.

***

### scopedProviderId?

> `readonly` `optional` **scopedProviderId?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/SiteRuntime.ts:50](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/Provider/SiteRuntime.ts#L50)

The scoped provider ID value.
