---
title: "PictureInPicturePlacementPreference"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Common"
description: "Describes the picture in picture placement preference contract."
displayPath: "Common/PictureInPicture"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Common/PictureInPicture/interfaces/PictureInPicturePlacementPreference.md"
symbolKind: "Interface"
---
Defined in: [src/Common/PictureInPicture.ts:140](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/PictureInPicture.ts#L140)

Describes the picture in picture placement preference contract.

## Properties

### align?

> `readonly` `optional` **align?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [src/Common/PictureInPicture.ts:148](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/PictureInPicture.ts#L148)

Whether a completed drag springs to the corner of its current quadrant.

### lastPlacement?

> `readonly` `optional` **lastPlacement?**: [`PictureInPictureLastPlacement`](/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureLastPlacement/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureLastPlacement/"><code>PictureInPictureLastPlacement</code></a></span>

Defined in: [src/Common/PictureInPicture.ts:146](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/PictureInPicture.ts#L146)

The last placement value.

***

### monitor

> `readonly` **monitor**: [`PictureInPictureMonitorPreference`](/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureMonitorPreference/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Common/PictureInPicture/interfaces/PictureInPictureMonitorPreference/"><code>PictureInPictureMonitorPreference</code></a></span>

Defined in: [src/Common/PictureInPicture.ts:144](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/PictureInPicture.ts#L144)

The monitor value.

***

### position

> `readonly` **position**: `"top-left"` \| `"top-right"` \| `"bottom-left"` \| `"bottom-right"` \| `"last"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;top-left&quot; | &quot;top-right&quot; | &quot;bottom-left&quot; | &quot;bottom-right&quot; | &quot;last&quot;</code></span>

Defined in: [src/Common/PictureInPicture.ts:142](https://github.com/fabyday/kawaikara/blob/549a353/src/Common/PictureInPicture.ts#L142)

The position value.
