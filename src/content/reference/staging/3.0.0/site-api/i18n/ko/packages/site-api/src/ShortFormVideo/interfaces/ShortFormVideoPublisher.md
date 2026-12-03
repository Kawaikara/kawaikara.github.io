---
title: "ShortFormVideoPublisher"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ShortFormVideo"
description: "현재 숏폼 영상 게시자의 식별자와 표시 정보입니다."
displayPath: "ShortFormVideo"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/ShortFormVideo/interfaces/ShortFormVideoPublisher.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/ShortFormVideo.ts:30](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ShortFormVideo.ts#L30)

현재 숏폼 영상 게시자의 식별자와 표시 정보입니다.

## Properties

### handle?

> `readonly` `optional` **handle?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/ShortFormVideo.ts:36](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ShortFormVideo.ts#L36)

게시자를 표시할 선택적 계정 handle입니다.

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/ShortFormVideo.ts:32](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ShortFormVideo.ts#L32)

소유 범위에서 항목을 식별하는 안정적인 key입니다. 표시 이름과 구분하고 저장 후 임의 변경하지 마세요.

***

### imageUrl?

> `readonly` `optional` **imageUrl?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/ShortFormVideo.ts:38](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ShortFormVideo.ts#L38)

항목의 표시용 이미지 URL입니다.

***

### label

> `readonly` **label**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/ShortFormVideo.ts:34](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ShortFormVideo.ts#L34)

사용자에게 표시할 항목 문구입니다.
