---
title: "StandardVideoLocation"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the standard video location contract."
displayPath: "Main/Functional/Video/VideoLibrary"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Video/VideoLibrary/interfaces/StandardVideoLocation.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Video/VideoLibrary.ts:59](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoLibrary.ts#L59)

Describes the standard video location contract.

## Properties

### name

> `readonly` **name**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Video/VideoLibrary.ts:68](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoLibrary.ts#L68)

The name value.

### nameKey?

> `readonly` `optional` **nameKey?**: `"downloads"` \| `"home"` \| `"desktop"` \| `"documents"` \| `"videos"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;downloads&quot; | &quot;home&quot; | &quot;desktop&quot; | &quot;documents&quot; | &quot;videos&quot;</code></span>

Defined in: [src/Main/Functional/Video/VideoLibrary.ts:61](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoLibrary.ts#L61)

Optional catalog key for an OS-provided standard folder.

***

### path

> `readonly` **path**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Functional/Video/VideoLibrary.ts:70](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Video/VideoLibrary.ts#L70)

The path value.
