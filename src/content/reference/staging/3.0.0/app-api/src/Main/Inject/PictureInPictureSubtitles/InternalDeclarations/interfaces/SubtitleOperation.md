---
title: "SubtitleOperation"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Serializable operations for one frame-scoped DOM adapter."
displayPath: "Main/Inject/PictureInPictureSubtitles/InternalDeclarations"
section: "app-api"
sourceRef: "e8b28d4"
sourcePath: "src/Main/Inject/PictureInPictureSubtitles/InternalDeclarations/interfaces/SubtitleOperation.md"
symbolKind: "Interface"
---
Defined in: [src/Main/Inject/PictureInPictureSubtitles.ts:5](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Inject/PictureInPictureSubtitles.ts#L5)

Serializable operations for one frame-scoped DOM adapter.

## Extends

- [`PictureInPictureDomSubtitleOptions`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureDomSubtitleOptions/)

## Properties

### alignment?

> `readonly` `optional` **alignment?**: [`PictureInPictureSubtitleAlignment`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureSubtitleAlignment/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureSubtitleAlignment/"><code>PictureInPictureSubtitleAlignment</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:28](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L28)

Override only the specified axes; absent means the existing App alignment.

#### Inherited from

[`PictureInPictureDomSubtitleOptions`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureDomSubtitleOptions/).[`alignment`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureDomSubtitleOptions/#alignment)

### alignmentSelectors?

> `readonly` `optional` **alignmentSelectors?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:30](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L30)

Actual caption windows to position, without rewriting their internal scrolling/clipping layers.

#### Inherited from

[`PictureInPictureDomSubtitleOptions`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureDomSubtitleOptions/).[`alignmentSelectors`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureDomSubtitleOptions/#alignmentselectors)

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [src/Main/Inject/PictureInPictureSubtitles.ts:7](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Inject/PictureInPictureSubtitles.ts#L7)

Opaque adapter identity, never an IPC channel.

***

### ~~layout?~~

> `readonly` `optional` **layout?**: `"preserve"` \| `"horizontal-center"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;preserve&quot; | &quot;horizontal-center&quot;</code></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:26](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L26)

#### Deprecated

Use alignment; retained for older bundles and layout opt-outs.

#### Inherited from

[`PictureInPictureDomSubtitleOptions`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureDomSubtitleOptions/).[`layout`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureDomSubtitleOptions/#layout)

***

### nativeCueFontSize?

> `readonly` `optional` **nativeCueFontSize?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:36](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L36)

Native cue base size in CSS units; Chromium's default is approximately 5vh.

#### Inherited from

[`PictureInPictureDomSubtitleOptions`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureDomSubtitleOptions/).[`nativeCueFontSize`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureDomSubtitleOptions/#nativecuefontsize)

***

### nativeCues?

> `readonly` `optional` **nativeCues?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:34](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L34)

Also resize/center native WebVTT cues on the active video (default: true).

#### Inherited from

[`PictureInPictureDomSubtitleOptions`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureDomSubtitleOptions/).[`nativeCues`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureDomSubtitleOptions/#nativecues)

***

### overlaySelectors?

> `readonly` `optional` **overlaySelectors?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:22](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L22)

Caption layers to retain in PiP, in addition to standard player selectors.

#### Inherited from

[`PictureInPictureDomSubtitleOptions`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureDomSubtitleOptions/).[`overlaySelectors`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureDomSubtitleOptions/#overlayselectors)

***

### scale?

> `readonly` `optional` **scale?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [src/Main/Inject/PictureInPictureSubtitles.ts:9](https://github.com/fabyday/kawaikara/blob/e8b28d4/src/Main/Inject/PictureInPictureSubtitles.ts#L9)

Absolute size multiplier; absent means dispose.

***

### scaleMode?

> `readonly` `optional` **scaleMode?**: `"text"` \| `"box"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;text&quot; | &quot;box&quot;</code></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:32](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L32)

Resize text by default; box mode scales whole caption windows and preserves rolling buffers.

#### Inherited from

[`PictureInPictureDomSubtitleOptions`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureDomSubtitleOptions/).[`scaleMode`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureDomSubtitleOptions/#scalemode)

***

### textSelectors?

> `readonly` `optional` **textSelectors?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:24](https://github.com/fabyday/kawaikara/blob/e8b28d4/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L24)

Explicit text targets, instead of automatically discovering caption text.

#### Inherited from

[`PictureInPictureDomSubtitleOptions`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureDomSubtitleOptions/).[`textSelectors`](/api/staging/3.0.0/app/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureDomSubtitleOptions/#textselectors)
