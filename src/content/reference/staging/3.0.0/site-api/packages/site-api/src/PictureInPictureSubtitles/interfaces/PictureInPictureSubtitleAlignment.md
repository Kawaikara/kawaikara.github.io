---
title: "PictureInPictureSubtitleAlignment"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PictureInPictureSubtitles"
description: "Provider-owned placement; omitted axes retain the App's default alignment."
displayPath: "PictureInPictureSubtitles"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleAlignment.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:10](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L10)

Provider-owned placement; omitted axes retain the App's default alignment.

## Properties

### bottomInsetRatio?

> `readonly` `optional` **bottomInsetRatio?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:16](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L16)

Bottom gap as a fraction of displayed image height (default: 0.08, bounded to 0–0.4).

### horizontal?

> `readonly` `optional` **horizontal?**: `"center"` \| `"preserve"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;center&quot; | &quot;preserve&quot;</code></span>

Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:12](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L12)

Center on the displayed video image by default, or retain player placement.

***

### minimumBottomInsetPx?

> `readonly` `optional` **minimumBottomInsetPx?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:18](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L18)

Minimum bottom gap in CSS pixels (default: 12, never more than 25% of image height).

***

### vertical?

> `readonly` `optional` **vertical?**: `"bottom"` \| `"preserve"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;bottom&quot; | &quot;preserve&quot;</code></span>

Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:14](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L14)

Retain player placement by default, or anchor above the displayed image's bottom.
