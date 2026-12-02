---
title: "PageVideoCandidate"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the page video candidate contract."
displayPath: "Main/Inject/PictureInPictureVideo"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Inject/PictureInPictureVideo/interfaces/PageVideoCandidate.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Inject/PictureInPictureVideo.ts:4](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Inject/PictureInPictureVideo.ts#L4)

Describes the page video candidate contract.

## Properties

### score

> `readonly` **score**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Inject/PictureInPictureVideo.ts:6](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Inject/PictureInPictureVideo.ts#L6)

The score value.

### status

> `readonly` **status**: `"no-video"` \| `"not-ready"` \| `"ready"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;no-video&quot; | &quot;not-ready&quot; | &quot;ready&quot;</code></span>

Defined in: [src/Main/Inject/PictureInPictureVideo.ts:8](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Inject/PictureInPictureVideo.ts#L8)

The status value.

***

### videoHeight?

> `readonly` `optional` **videoHeight?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Inject/PictureInPictureVideo.ts:10](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Inject/PictureInPictureVideo.ts#L10)

The video height value.

***

### videoWidth?

> `readonly` `optional` **videoWidth?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Inject/PictureInPictureVideo.ts:12](https://github.com/fabyday/kawaikara/blob/5170c4d/src/Main/Inject/PictureInPictureVideo.ts#L12)

The video width value.
