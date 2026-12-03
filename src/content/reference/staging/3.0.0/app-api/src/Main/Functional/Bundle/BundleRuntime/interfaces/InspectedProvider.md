---
title: "InspectedProvider"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the inspected provider contract."
displayPath: "Main/Functional/Bundle/BundleRuntime"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/interfaces/InspectedProvider.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Bundle/BundleRuntime.ts:105](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/BundleRuntime.ts#L105)

Describes the inspected provider contract.

## Properties

### directoryPath

> `readonly` **directoryPath**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Bundle/BundleRuntime.ts:107](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/BundleRuntime.ts#L107)

The directory path value.

### localization?

> `readonly` `optional` **localization?**: `Readonly`\<`Record`\<`string`, `Readonly`\<`Record`\<`string`, `string`\>\>\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, Readonly&lt;Record&lt;string, string&gt;&gt;&gt;&gt;</code></a></span>

Defined in: [src/Main/Functional/Bundle/BundleRuntime.ts:111](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/BundleRuntime.ts#L111)

The localization value.

***

### manifest

> `readonly` **manifest**: [`ProviderManifest`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderManifest/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/ProviderManifest/"><code>ProviderManifest</code></a></span>

Defined in: [src/Main/Functional/Bundle/BundleRuntime.ts:109](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/BundleRuntime.ts#L109)

The manifest value.

***

### plugins

> `readonly` **plugins**: readonly [`InspectedPlugin`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/interfaces/InspectedPlugin/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/interfaces/InspectedPlugin/"><code>readonly InspectedPlugin[]</code></a></span>

Defined in: [src/Main/Functional/Bundle/BundleRuntime.ts:113](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Bundle/BundleRuntime.ts#L113)

The plugins value.
