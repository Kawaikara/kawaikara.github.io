---
title: "PictureInPictureDomSubtitleOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PictureInPictureSubtitles"
description: "DOM 자막을 위한 선택적 편의 adapter입니다. 자체 controller를 구현하면 사용할 필요가 없습니다."
displayPath: "PictureInPictureSubtitles"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/PictureInPictureSubtitles/interfaces/PictureInPictureDomSubtitleOptions.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/PictureInPictureSubtitles.ts:22](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L22)

DOM 자막을 위한 선택적 편의 adapter입니다. 자체 controller를 구현하면 사용할 필요가 없습니다.

## Properties

### alignment?

> `readonly` `optional` **alignment?**: [`PictureInPictureSubtitleAlignment`](/api/staging/3.0.0/site-api/i18n/ko/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleAlignment/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleAlignment/"><code>PictureInPictureSubtitleAlignment</code></a></span>

정의 위치: [packages/site-api/src/PictureInPictureSubtitles.ts:30](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L30)

지정한 축만 덮어씁니다. 생략하면 앱의 기존 정렬을 사용합니다.

### alignmentSelectors?

> `readonly` `optional` **alignmentSelectors?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

정의 위치: [packages/site-api/src/PictureInPictureSubtitles.ts:32](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L32)

실제로 배치할 자막 창의 선택자입니다. 내부 스크롤·클리핑 레이어는 재작성하지 않습니다.

***

### ~~layout?~~

> `readonly` `optional` **layout?**: `"preserve"` \| `"horizontal-center"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;preserve&quot; | &quot;horizontal-center&quot;</code></span>

정의 위치: [packages/site-api/src/PictureInPictureSubtitles.ts:28](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L28)

#### Deprecated

alignment를 사용하세요. 이전 Bundle 호환성과 기존 배치 유지 용도로 남아 있습니다.

***

### nativeCueFontSize?

> `readonly` `optional` **nativeCueFontSize?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/PictureInPictureSubtitles.ts:38](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L38)

CSS 단위로 지정하는 기본 cue 글꼴 크기입니다. Chromium 기본값은 약 5vh입니다.

***

### nativeCues?

> `readonly` `optional` **nativeCues?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

정의 위치: [packages/site-api/src/PictureInPictureSubtitles.ts:36](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L36)

활성 video의 기본 WebVTT cue도 확대하고 중앙에 맞출지 지정합니다. 기본값은 true입니다.

***

### overlaySelectors?

> `readonly` `optional` **overlaySelectors?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

정의 위치: [packages/site-api/src/PictureInPictureSubtitles.ts:24](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L24)

표준 플레이어 선택자 외에 PiP에서 유지할 자막 레이어 선택자입니다.

***

### scaleMode?

> `readonly` `optional` **scaleMode?**: `"text"` \| `"box"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;text&quot; | &quot;box&quot;</code></span>

정의 위치: [packages/site-api/src/PictureInPictureSubtitles.ts:34](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L34)

기본값은 텍스트 크기만 변경합니다. box는 자막 창 전체를 확대해 롤링 자막 버퍼를 유지합니다.

***

### textSelectors?

> `readonly` `optional` **textSelectors?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

정의 위치: [packages/site-api/src/PictureInPictureSubtitles.ts:26](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PictureInPictureSubtitles.ts#L26)

자동 자막 탐색 대신 명시적으로 지정하는 텍스트 대상 선택자입니다.
