---
title: "ParsedVideoCandidate"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the parsed video candidate contract."
displayPath: "Main/Functional/Window/PictureInPicture/PictureInPictureRuntime"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/ParsedVideoCandidate.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:22](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L22)

Describes the parsed video candidate contract.

## Properties

### aspectRatio?

> `readonly` `optional` **aspectRatio?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:24](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L24)

The aspect ratio value.

### score

> `readonly` **score**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:26](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L26)

The score value.

***

### status

> `readonly` **status**: `"not-ready"` \| `"ready"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;not-ready&quot; | &quot;ready&quot;</code></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:28](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L28)

The status value.
