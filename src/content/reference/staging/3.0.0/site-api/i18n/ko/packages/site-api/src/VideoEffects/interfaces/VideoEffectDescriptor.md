---
title: "VideoEffectDescriptor"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · VideoEffects"
description: "원본 영상과 같은 실행 환경에서 사용하는 신뢰된 Bundle의 효과 정의입니다. frame IPC를 통해 실행 객체를 넘기지 않습니다."
displayPath: "VideoEffects"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/VideoEffects/interfaces/VideoEffectDescriptor.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/VideoEffects.ts:11](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/VideoEffects.ts#L11)

원본 영상과 같은 실행 환경에서 사용하는 신뢰된 Bundle의 효과 정의입니다. frame IPC를 통해 실행 객체를 넘기지 않습니다.

## Properties

### factory

> `readonly` **factory**: `string` \| \{ `execution?`: `"page"` \| `"worker"`; `gzipBase64`: `string`; `scale?`: `number`; \}
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string | { execution?: &quot;page&quot; | &quot;worker&quot;; gzipBase64: string; scale?: number; }</code></a></span>

정의 위치: [packages/site-api/src/VideoEffects.ts:17](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/VideoEffects.ts#L17)

video, canvas, options를 받아 render(): Promise<void>와 dispose(): void | Promise<void>를 가진 객체를 반환하는 비동기 factory입니다.

#### Union Members

`string`

##### Type Literal

\{ `execution?`: `"page"` \| `"worker"`; `gzipBase64`: `string`; `scale?`: `number`; \}

##### execution?

> `readonly` `optional` **execution?**: `"page"` \| `"worker"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;page&quot; | &quot;worker&quot;</code></span>

선택적 worker 실행입니다. { videoWidth, videoHeight, frame?: VideoFrame }과 OffscreenCanvas를 받습니다.

##### gzipBase64

> `readonly` **gzipBase64**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

gzip으로 압축해 base64로 담은 factory입니다. 앱은 Main 이벤트 루프 밖에서 필요할 때 해제하며 최대 64 MiB로 제한합니다.

##### scale?

> `readonly` `optional` **scale?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

입력 대비 worker 출력 크기 배율입니다. 범위는 1~4이고 기본값은 2입니다.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/VideoEffects.ts:13](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/VideoEffects.ts#L13)

다른 효과와 충돌하지 않도록 이름 공간을 포함한 효과 식별자입니다.

***

### options?

> `readonly` `optional` **options?**: `Readonly`\<`Record`\<`string`, `string` \| `number` \| `boolean`\>\>
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>Readonly&lt;Record&lt;string, string | number | boolean&gt;&gt;</code></a></span>

정의 위치: [packages/site-api/src/VideoEffects.ts:28](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/VideoEffects.ts#L28)

factory에 전달할 작고 평탄한 설정 스냅샷입니다. 앱은 효과별 key의 의미를 해석하지 않습니다.

***

### resolveVideo

> `readonly` **resolveVideo**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/VideoEffects.ts:15](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/VideoEffects.ts#L15)

적용 가능한 HTMLVideoElement 또는 null을 반환하는 페이지 함수 표현식입니다. 적용 대상을 고르는 정책은 Plugin이 소유합니다.
