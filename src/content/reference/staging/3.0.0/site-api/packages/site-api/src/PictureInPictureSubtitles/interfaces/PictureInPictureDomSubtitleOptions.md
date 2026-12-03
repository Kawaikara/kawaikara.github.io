---
title: "PictureInPictureDomSubtitleOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PictureInPictureSubtitles"
description: "Optional convenience adapter for DOM captions; custom controllers need not use it."
displayPath: "PictureInPictureSubtitles"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/PictureInPictureSubtitles/interfaces/PictureInPictureDomSubtitleOptions.md"
symbolKind: "Interface"
---
Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:22](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PictureInPictureSubtitles.ts#L22)

Optional convenience adapter for DOM captions; custom controllers need not use it.

## Properties

### alignment?

> `readonly` `optional` **alignment?**: [`PictureInPictureSubtitleAlignment`](/api/staging/3.0.0/site-api/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleAlignment/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleAlignment/"><code>PictureInPictureSubtitleAlignment</code></a></span>

Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:30](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PictureInPictureSubtitles.ts#L30)

Override only the specified axes; absent means the existing App alignment.

### alignmentSelectors?

> `readonly` `optional` **alignmentSelectors?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:32](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PictureInPictureSubtitles.ts#L32)

Actual caption windows to position, without rewriting their internal scrolling/clipping layers.

***

### ~~layout?~~

> `readonly` `optional` **layout?**: `"preserve"` \| `"horizontal-center"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;preserve&quot; | &quot;horizontal-center&quot;</code></span>

Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:28](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PictureInPictureSubtitles.ts#L28)

#### Deprecated

Use alignment; retained for older bundles and layout opt-outs.

***

### nativeCueFontSize?

> `readonly` `optional` **nativeCueFontSize?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:38](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PictureInPictureSubtitles.ts#L38)

Native cue base size in CSS units; Chromium's default is approximately 5vh.

***

### nativeCues?

> `readonly` `optional` **nativeCues?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:36](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PictureInPictureSubtitles.ts#L36)

Also resize/center native WebVTT cues on the active video (default: true).

***

### overlaySelectors?

> `readonly` `optional` **overlaySelectors?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:24](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PictureInPictureSubtitles.ts#L24)

Caption layers to retain in PiP, in addition to standard player selectors.

***

### scaleMode?

> `readonly` `optional` **scaleMode?**: `"text"` \| `"box"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;text&quot; | &quot;box&quot;</code></span>

Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:34](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PictureInPictureSubtitles.ts#L34)

Resize text by default; box mode scales whole caption windows and preserves rolling buffers.

***

### textSelectors?

> `readonly` `optional` **textSelectors?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [packages/site-api/src/PictureInPictureSubtitles.ts:26](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PictureInPictureSubtitles.ts#L26)

Explicit text targets, instead of automatically discovering caption text.
