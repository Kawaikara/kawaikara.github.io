---
title: "ExternalLoginOptions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "임시 브라우저 시작 주소, 완료 판별, 쿠키 동기화와 Viewer 복구 정책을 설정합니다."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/SiteContext/interfaces/ExternalLoginOptions.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/SiteContext.ts:17](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L17)

임시 브라우저 시작 주소, 완료 판별, 쿠키 동기화와 Viewer 복구 정책을 설정합니다.

## Properties

### autoActivate?

> `readonly` `optional` **autoActivate?**: [`object`](https://www.typescriptlang.org/docs/handbook/2/functions.html#object)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/functions.html#object"><code>object</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:25](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L25)

임시 브라우저의 시작 페이지가 준비되면 로그인 컨트롤을 활성화합니다. 사용자가 앱에서 이미 누른 로그인 버튼을 외부 브라우저에서 다시 누르지 않도록 합니다.

#### fallbackLabels?

> `readonly` `optional` **fallbackLabels?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

CSS 선택자로 찾지 못한 로그인 버튼을 문구로 판별할 대체 라벨입니다.

#### selector

> `readonly` **selector**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

페이지 안에서 대상 컨트롤을 찾는 CSS 선택자입니다.

### awaitBrowserCleanup?

> `readonly` `optional` **awaitBrowserCleanup?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:66](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L66)

Viewer를 복구하기 전에 외부 브라우저 프로세스가 닫힐 때까지 기다립니다.

***

### completionUrlFlags?

> `readonly` `optional` **completionUrlFlags?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:34](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L34)

로그인 완료 URL 정규식을 생성할 때 사용하는 flags입니다.

***

### completionUrlPattern

> `readonly` **completionUrlPattern**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:32](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L32)

외부 페이지 URL에서 로그인 완료를 판별할 정규식 소스입니다.

***

### cookieImportMode?

> `readonly` `optional` **cookieImportMode?**: `"preserve-source"` \| `"domain-scoped-https"`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>&quot;preserve-source&quot; | &quot;domain-scoped-https&quot;</code></span>

정의 위치: [packages/site-api/src/SiteContext.ts:64](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L64)

완료된 외부 브라우저 쿠키를 가져올 때 사용할 변환 모드입니다. domain-scoped-https는 Chromium HTTPS 소스 범위에 의존하는 봇 방지 쿠키를 위해 이전 main 브랜치와 같은 처리를 합니다.

***

### cookieSettleMs?

> `readonly` `optional` **cookieSettleMs?**: [`number`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>number</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:68](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L68)

쿠키를 가져오기 전에 수집 결과가 변경 없이 유지되어야 하는 시간입니다. 단위는 밀리초입니다.

***

### locale?

> `readonly` `optional` **locale?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:40](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L40)

임시 로그인 화면에서 사용할 언어입니다.

***

### replaceSessionCookies?

> `readonly` `optional` **replaceSessionCookies?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:52](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L52)

대상 Electron Session의 모든 쿠키를 완료된 외부 브라우저의 쿠키로 교체합니다. 외부 브라우저는 임시이며 쿠키 이외의 브라우저 저장소는 이전하지 않습니다.

***

### requiredCookies?

> `readonly` `optional` **requiredCookies?**: readonly [`SiteCookieMetadata`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteCookieMetadata/)[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteCookieMetadata/"><code>readonly SiteCookieMetadata[]</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:70](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L70)

기존 사이트 데이터를 지우기 전에 존재를 확인할 비분할 쿠키의 이름·도메인 목록입니다.

***

### resetSessionOrigins?

> `readonly` `optional` **resetSessionOrigins?**: readonly `string`[]
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>readonly string[]</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:46](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L46)

외부 브라우저 쿠키를 가져오기 전에 기존 데이터를 지울 HTTPS origin입니다. 기존 내장 브라우저 세션과 로그인 상태를 안전하게 병합할 수 없는 사이트에서만 사용하세요.

***

### returnUrl?

> `readonly` `optional` **returnUrl?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:36](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L36)

외부 로그인 브라우저를 닫은 뒤 Viewer에 복구할 URL입니다.

***

### seedSessionCookies?

> `readonly` `optional` **seedSessionCookies?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:58](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L58)

대상 Session 쿠키를 임시 외부 브라우저에 미리 넣습니다. 전용 인증 프로필에서만 사용하세요. 계정 추가 흐름에서 기존 계정 상태를 유지하기 위한 옵션입니다.

***

### siteTitle?

> `readonly` `optional` **siteTitle?**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:38](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L38)

임시 로그인 화면에 표시할 사이트 이름입니다.

***

### startUrl

> `readonly` **startUrl**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:19](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L19)

임시 외부 로그인 브라우저에서 처음 열 URL입니다.

***

### strictCookieSynchronization?

> `readonly` `optional` **strictCookieSynchronization?**: [`boolean`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>boolean</code></a></span>

정의 위치: [packages/site-api/src/SiteContext.ts:72](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L72)

쿠키 쓰기·검증 실패를 로그인 완료로 보고하지 않고 오류로 처리합니다.
