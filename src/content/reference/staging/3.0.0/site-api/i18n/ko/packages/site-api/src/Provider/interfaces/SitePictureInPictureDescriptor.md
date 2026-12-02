---
title: "SitePictureInPictureDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "앱 PiP 제공 여부와 페이지 자체 PiP 억제, 선택자 등 사이트별 정책입니다."
displayPath: "Provider"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Provider/interfaces/SitePictureInPictureDescriptor.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Provider.ts:211](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L211)

앱 PiP 제공 여부와 페이지 자체 PiP 억제, 선택자 등 사이트별 정책입니다.

## Properties

### ~~contentOverlaySelectors?~~

> `readonly` `optional` **contentOverlaySelectors?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:239](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L239)

통합 PiP 영상 위에 유지할 페이지 overlay입니다.

#### Deprecated

createPictureInPictureSubtitleController를 구현하세요. 기존 외부 Bundle 호환용이며 내장 Provider는 메서드 API를 사용합니다.

### enabled?

> `readonly` `optional` **enabled?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:218](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L218)

이 Provider에서 Kawaikara 통합 PiP action을 제공합니다. 책·음악 전용처럼 영상을 표시하지 않는 연동에서는 끄세요. 개별 경로의 허용 여부는 allowPictureInPicture()가 결정합니다.

***

### pageControlSelectors?

> `readonly` `optional` **pageControlSelectors?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:233](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L233)

앱의 공통 PiP 컨트롤 선택자에 추가할 사이트별 선택자입니다.

***

### pageRequestPolicy?

> `readonly` `optional` **pageRequestPolicy?**: `"allow"` \| `"block"` \| `"transient"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;allow&quot; | &quot;block&quot; | &quot;transient&quot;</code></span>

정의 위치: [packages/site-api/src/Provider.ts:231](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L231)

페이지 PiP 컨트롤이 억제된 상태에서 HTML video가 요청한 PiP를 처리하는 정책입니다. 기본값 block은 차단합니다. transient는 자동 요청에 잠시 진입한 뒤 닫아 SPA의 진입·종료 정리 hook을 실행하되 별도의 사용자 PiP 흐름은 노출하지 않습니다.

***

### suppressPageControls?

> `readonly` `optional` **suppressPageControls?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:224](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Provider.ts#L224)

페이지 자체 PiP 컨트롤을 숨기고 비활성화하여 모든 전환을 Kawaikara 창 생명주기로 통일합니다. 앱 PiP action의 노출 여부와 관계없이 기본값은 true입니다.
