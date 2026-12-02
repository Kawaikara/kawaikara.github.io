---
title: "SitePageInjection"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "생명주기 이벤트에 따라 반복 실행할 페이지 소스와 정리 스크립트의 등록 계약입니다."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SitePageInjection.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/SiteContext.ts:173](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L173)

생명주기 이벤트에 따라 반복 실행할 페이지 소스와 정리 스크립트의 등록 계약입니다.

## Properties

### cleanup?

> `readonly` `optional` **cleanup?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:181](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L181)

등록 해제 시 호스트가 페이지 안에서 실행할 정리 스크립트입니다.

### frames?

> `readonly` `optional` **frames?**: [`SitePageFrameScope`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/type-aliases/SitePageFrameScope/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/SiteContext/type-aliases/SitePageFrameScope/"><code>SitePageFrameScope</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:185](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L185)

기본 실행 범위는 주 문서입니다.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:177](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L177)

Provider 범위에서 고유하며 진단에도 사용하는 안정적인 주입 이름입니다.

***

### phases?

> `readonly` `optional` **phases?**: readonly [`SitePagePhase`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/type-aliases/SitePagePhase/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/SiteContext/type-aliases/SitePagePhase/"><code>readonly SitePagePhase[]</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:183](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L183)

기본값은 dom-ready와 did-finish-load입니다.

***

### runImmediately?

> `readonly` `optional` **runImmediately?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:187](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L187)

등록할 때 현재 문서에도 즉시 적용할지 지정합니다. 기본값은 false입니다.

***

### signal?

> `readonly` `optional` **signal?**: `AbortSignal`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>AbortSignal</code></span>

정의 위치: [packages/site-api/src/SiteContext.ts:175](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L175)

호스트가 공급하는 활성화 취소 신호입니다. Plugin 비활성화 뒤 대기 작업이 실행되지 않게 합니다.

***

### source

> `readonly` **source**: `string` \| (() => `string` \| `Promise`\<`string`\>)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string | (() =&gt; string | Promise&lt;string&gt;)</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:179](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L179)

매 실행 전에 다시 생성하여 최신 설정과 action URL을 반영할 수 있는 소스 문자열 또는 factory입니다.
