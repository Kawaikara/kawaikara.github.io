---
title: "EnterUnifiedPictureInPictureOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Describes the enter unified picture in picture options contract."
displayPath: "Main/Inject/UnifiedPictureInPicturePage/InternalDeclarations"
section: "app-api"
sourceRef: "549a353"
sourcePath: "src/Main/Inject/UnifiedPictureInPicturePage/InternalDeclarations/interfaces/EnterUnifiedPictureInPictureOptions.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Inject/UnifiedPictureInPicturePage.ts:70](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Inject/UnifiedPictureInPicturePage.ts#L70)

Describes the enter unified picture in picture options contract.

## Properties

### contentOverlaySelectors

> `readonly` **contentOverlaySelectors**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [src/Main/Inject/UnifiedPictureInPicturePage.ts:74](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Inject/UnifiedPictureInPicturePage.ts#L74)

The content overlay selectors value.

### labels

> `readonly` **labels**: `Pick`\<[`VideoMessages`](/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/VideoMessages/), `"play"` \| `"pause"` \| `"returnToApp"`\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Localization/RendererMessages/interfaces/VideoMessages/"><code>Pick&lt;VideoMessages, &quot;play&quot; | &quot;pause&quot; | &quot;returnToApp&quot;&gt;</code></a></span>

Defined in: [src/Main/Inject/UnifiedPictureInPicturePage.ts:72](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Inject/UnifiedPictureInPicturePage.ts#L72)

UI copy is resolved in Main before serialization into the remote page.

***

### playbackButtonSize

> `readonly` **playbackButtonSize**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Inject/UnifiedPictureInPicturePage.ts:76](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Inject/UnifiedPictureInPicturePage.ts#L76)

The playback button size value.

***

### playbackMessage

> `readonly` **playbackMessage**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Inject/UnifiedPictureInPicturePage.ts:78](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Inject/UnifiedPictureInPicturePage.ts#L78)

The playback message value.

***

### restoreMessage

> `readonly` **restoreMessage**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Inject/UnifiedPictureInPicturePage.ts:80](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Inject/UnifiedPictureInPicturePage.ts#L80)

The restore message value.

***

### videoSizeMessage

> `readonly` **videoSizeMessage**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Inject/UnifiedPictureInPicturePage.ts:82](https://github.com/fabyday/kawaikara/blob/549a353/src/Main/Inject/UnifiedPictureInPicturePage.ts#L82)

The intrinsic video-size message prefix value.
