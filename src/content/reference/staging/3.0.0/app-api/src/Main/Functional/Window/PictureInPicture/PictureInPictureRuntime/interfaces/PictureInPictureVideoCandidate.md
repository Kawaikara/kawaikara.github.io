---
title: "PictureInPictureVideoCandidate"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the picture in picture video candidate contract."
displayPath: "Main/Functional/Window/PictureInPicture/PictureInPictureRuntime"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime/interfaces/PictureInPictureVideoCandidate.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:32](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L32)

Describes the picture in picture video candidate contract.

## Properties

### aspectRatio?

> `readonly` `optional` **aspectRatio?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:34](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L34)

The aspect ratio value.

### frame

> `readonly` **frame**: `WebFrameMain`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>WebFrameMain</code></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:36](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L36)

The frame value.

***

### score

> `readonly` **score**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:38](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L38)

The score value.

***

### status

> `readonly` **status**: `"not-ready"` \| `"ready"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;not-ready&quot; | &quot;ready&quot;</code></span>

Defined in: [src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts:40](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Functional/Window/PictureInPicture/PictureInPictureRuntime.ts#L40)

The status value.
