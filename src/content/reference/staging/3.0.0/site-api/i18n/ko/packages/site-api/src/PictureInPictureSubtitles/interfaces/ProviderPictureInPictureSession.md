---
title: "ProviderPictureInPictureSession"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PictureInPictureSubtitles"
description: "앱이 소유하며 플레이어 frame에 한정된 기능입니다. Electron 객체나 원격 DOM 핸들을 노출하지 않습니다."
displayPath: "PictureInPictureSubtitles"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/PictureInPictureSubtitles/interfaces/ProviderPictureInPictureSession.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/PictureInPictureSubtitles.ts:42](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PictureInPictureSubtitles.ts#L42)

앱이 소유하며 플레이어 frame에 한정된 기능입니다. Electron 객체나 원격 DOM 핸들을 노출하지 않습니다.

## Properties

### page?

> `readonly` `optional` **page?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

정의 위치: [packages/site-api/src/PictureInPictureSubtitles.ts:50](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PictureInPictureSubtitles.ts#L50)

사용자 페이지 스크립트에는 기존 script-injection 권한이 필요합니다.

#### execute()

> **execute**\<`T`\>(`source`): `Promise`\<`T`\>

이 플레이어 frame에서만 스크립트를 실행합니다. 세션 해제 후에는 사용할 수 없습니다.

##### Type Parameters

###### T

`T` = `unknown`

##### Parameters

###### source

`string`

##### Returns

`Promise`\<`T`\>

### url

> `readonly` **url**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/PictureInPictureSubtitles.ts:44](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PictureInPictureSubtitles.ts#L44)

실제 플레이어 frame의 URL입니다. Viewer의 URL과 다를 수 있습니다.

## Methods

### createDomSubtitleController()

> **createDomSubtitleController**(`options?`): [`PictureInPictureSubtitleController`](/api/staging/3.0.0/site-api/i18n/ko/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController/)

정의 위치: [packages/site-api/src/PictureInPictureSubtitles.ts:46](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/PictureInPictureSubtitles.ts#L46)

스타일 변경을 되돌릴 수 있는 표준 DOM·WebVTT 자막 adapter를 만듭니다. 앱이 PiP 종료 시 해제합니다.

#### Parameters

##### options?

[`PictureInPictureDomSubtitleOptions`](/api/staging/3.0.0/site-api/i18n/ko/PictureInPictureSubtitles/interfaces/PictureInPictureDomSubtitleOptions/)

#### Returns

[`PictureInPictureSubtitleController`](/api/staging/3.0.0/site-api/i18n/ko/PictureInPictureSubtitles/interfaces/PictureInPictureSubtitleController/)
