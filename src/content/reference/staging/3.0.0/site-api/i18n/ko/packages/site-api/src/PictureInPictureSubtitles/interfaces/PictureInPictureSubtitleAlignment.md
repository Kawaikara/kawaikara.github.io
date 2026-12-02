---
title: "PictureInPictureSubtitleAlignment"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PictureInPictureSubtitles"
description: "Provider가 지정하는 자막 배치입니다. 생략한 축은 앱 기본 정렬을 유지합니다."
displayPath: "PictureInPictureSubtitles"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleAlignment.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/PictureInPictureSubtitles.ts:10](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L10)

Provider가 지정하는 자막 배치입니다. 생략한 축은 앱 기본 정렬을 유지합니다.

## Properties

### bottomInsetRatio?

> `readonly` `optional` **bottomInsetRatio?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

정의 위치: [packages/site-api/src/PictureInPictureSubtitles.ts:16](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L16)

표시 영상 높이 대비 아래 여백 비율입니다. 기본값은 0.08이며 0~0.4로 제한됩니다.

### horizontal?

> `readonly` `optional` **horizontal?**: `"center"` \| `"preserve"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;center&quot; | &quot;preserve&quot;</code></span>

정의 위치: [packages/site-api/src/PictureInPictureSubtitles.ts:12](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L12)

기본적으로 표시 중인 영상의 가로 중앙에 맞춥니다. preserve는 플레이어 배치를 유지합니다.

***

### minimumBottomInsetPx?

> `readonly` `optional` **minimumBottomInsetPx?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

정의 위치: [packages/site-api/src/PictureInPictureSubtitles.ts:18](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L18)

CSS 픽셀 단위의 최소 아래 여백입니다. 기본값은 12이며 영상 높이의 25%를 넘지 않습니다.

***

### vertical?

> `readonly` `optional` **vertical?**: `"bottom"` \| `"preserve"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;bottom&quot; | &quot;preserve&quot;</code></span>

정의 위치: [packages/site-api/src/PictureInPictureSubtitles.ts:14](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L14)

기본적으로 플레이어의 세로 배치를 유지합니다. bottom은 표시 중인 영상의 아래쪽을 기준으로 배치합니다.
