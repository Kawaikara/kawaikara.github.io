---
title: "SiteExternalLoginFlowOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalLoginFlow"
description: "로그인 버튼 선택자, action id, 외부 로그인 options를 선언합니다."
displayPath: "ExternalLoginFlow"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/ExternalLoginFlow/interfaces/SiteExternalLoginFlowOptions.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/ExternalLoginFlow.ts:6](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalLoginFlow.ts#L6)

로그인 버튼 선택자, action id, 외부 로그인 options를 선언합니다.

## Properties

### action?

> `readonly` `optional` **action?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/ExternalLoginFlow.ts:10](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalLoginFlow.ts#L10)

호스트가 handler로 전달할 action 식별자입니다.

### fallbackLabels?

> `readonly` `optional` **fallbackLabels?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

정의 위치: [packages/site-api/src/ExternalLoginFlow.ts:14](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalLoginFlow.ts#L14)

CSS 선택자로 찾지 못한 로그인 버튼을 문구로 판별할 대체 라벨입니다.

***

### id

> `readonly` **id**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/ExternalLoginFlow.ts:8](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalLoginFlow.ts#L8)

소유 범위에서 항목을 식별하는 안정적인 key입니다. 표시 이름과 구분하고 저장 후 임의 변경하지 마세요.

***

### login

> `readonly` **login**: [`ExternalLoginOptions`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/ExternalLoginOptions/) \| (() => [`ExternalLoginOptions`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/ExternalLoginOptions/))
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/ExternalLoginOptions/"><code>ExternalLoginOptions | (() =&gt; ExternalLoginOptions)</code></a></span>

정의 위치: [packages/site-api/src/ExternalLoginFlow.ts:16](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalLoginFlow.ts#L16)

외부 로그인 options 또는 매 실행 시 최신 options를 만드는 factory입니다.

***

### selector

> `readonly` **selector**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/ExternalLoginFlow.ts:12](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalLoginFlow.ts#L12)

페이지 안에서 대상 컨트롤을 찾는 CSS 선택자입니다.
