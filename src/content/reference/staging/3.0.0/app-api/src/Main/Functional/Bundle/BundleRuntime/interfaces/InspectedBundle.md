---
title: "InspectedBundle"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the inspected bundle contract."
displayPath: "Main/Functional/Bundle/BundleRuntime"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/interfaces/InspectedBundle.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Bundle/BundleRuntime.ts:117](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/BundleRuntime.ts#L117)

Describes the inspected bundle contract.

## Properties

### manifest

> `readonly` **manifest**: [`BundleManifest`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/BundleManifest/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/BundleManifest/"><code>BundleManifest</code></a></span>

Defined in: [src/Main/Functional/Bundle/BundleRuntime.ts:121](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/BundleRuntime.ts#L121)

The manifest value.

### permissions

> `readonly` **permissions**: readonly [`SitePermission`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/SitePermission/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/type-aliases/SitePermission/"><code>readonly SitePermission[]</code></a></span>

Defined in: [src/Main/Functional/Bundle/BundleRuntime.ts:127](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/BundleRuntime.ts#L127)

The permissions value.

***

### plugins

> `readonly` **plugins**: readonly [`InspectedPlugin`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/interfaces/InspectedPlugin/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/interfaces/InspectedPlugin/"><code>readonly InspectedPlugin[]</code></a></span>

Defined in: [src/Main/Functional/Bundle/BundleRuntime.ts:125](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/BundleRuntime.ts#L125)

The plugins value.

***

### providers

> `readonly` **providers**: readonly \[[`InspectedProvider`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/interfaces/InspectedProvider/), [`InspectedProvider`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/interfaces/InspectedProvider/)\]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/interfaces/InspectedProvider/"><code>readonly [InspectedProvider, InspectedProvider]</code></a></span>

Defined in: [src/Main/Functional/Bundle/BundleRuntime.ts:123](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/BundleRuntime.ts#L123)

The providers value.

***

### rootPath

> `readonly` **rootPath**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Bundle/BundleRuntime.ts:119](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Functional/Bundle/BundleRuntime.ts#L119)

The root path value.
