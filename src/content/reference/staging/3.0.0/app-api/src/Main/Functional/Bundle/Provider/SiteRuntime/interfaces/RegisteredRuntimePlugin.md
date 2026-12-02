---
title: "RegisteredRuntimePlugin"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the registered runtime plugin contract."
displayPath: "Main/Functional/Bundle/Provider/SiteRuntime"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Functional/Bundle/Provider/SiteRuntime/interfaces/RegisteredRuntimePlugin.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Bundle/Provider/SiteRuntime.ts:43](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/SiteRuntime.ts#L43)

Describes the registered runtime plugin contract.

## Properties

### bundleId

> `readonly` **bundleId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/SiteRuntime.ts:47](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/SiteRuntime.ts#L47)

The bundle ID value.

### constructor

> `readonly` **constructor**: [`PluginConstructor`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/PluginConstructor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/PluginConstructor/"><code>PluginConstructor</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/SiteRuntime.ts:49](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/SiteRuntime.ts#L49)

The function Object() { [native code] } value.

***

### metadata

> `readonly` **metadata**: [`PluginMetadata`](/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/InternalDeclarations/interfaces/PluginMetadata/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/Provider/SiteRuntime/InternalDeclarations/interfaces/PluginMetadata/"><code>PluginMetadata</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/SiteRuntime.ts:51](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/SiteRuntime.ts#L51)

The metadata value.

***

### permissions

> `readonly` **permissions**: readonly [`SitePermission`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/SitePermission/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/SitePermission/"><code>readonly SitePermission[]</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/SiteRuntime.ts:45](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/SiteRuntime.ts#L45)

Permission ceiling of the Bundle that owns this Plugin.

***

### scopedProviderId?

> `readonly` `optional` **scopedProviderId?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Bundle/Provider/SiteRuntime.ts:53](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Functional/Bundle/Provider/SiteRuntime.ts#L53)

The scoped provider ID value.
