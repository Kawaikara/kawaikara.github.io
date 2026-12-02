---
title: "PictureInPictureSubtitleAlignment"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Source API · Main"
description: "Provider-owned placement; omitted axes retain the App's default alignment."
displayPath: "Main/Functional/Bundle/BundleRuntime/InternalDeclarations"
section: "app-api"
sourceRef: "5170c4d"
sourcePath: "src/Main/Functional/Bundle/BundleRuntime/InternalDeclarations/interfaces/PictureInPictureSubtitleAlignment.md"
symbolKind: "Interface"
---
Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:9](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L9)

Provider-owned placement; omitted axes retain the App's default alignment.

## Properties

### bottomInsetRatio?

> `readonly` `optional` **bottomInsetRatio?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:15](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L15)

Bottom gap as a fraction of displayed image height (default: 0.08, bounded to 0–0.4).

### horizontal?

> `readonly` `optional` **horizontal?**: `"center"` \| `"preserve"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;center&quot; | &quot;preserve&quot;</code></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:11](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L11)

Center on the displayed video image by default, or retain player placement.

***

### minimumBottomInsetPx?

> `readonly` `optional` **minimumBottomInsetPx?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:17](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L17)

Minimum bottom gap in CSS pixels (default: 12, never more than 25% of image height).

***

### vertical?

> `readonly` `optional` **vertical?**: `"bottom"` \| `"preserve"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;bottom&quot; | &quot;preserve&quot;</code></span>

Defined in: [../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts:13](https://github.com/fabyday/kawaikara/blob/5170c4d/../../../../../../../../Users/yabai/myproject/2024/KawaikaraProject/kawaikara/dev3/packages/site-api/dist/PictureInPictureSubtitles.d.ts#L13)

Retain player placement by default, or anchor above the displayed image's bottom.
