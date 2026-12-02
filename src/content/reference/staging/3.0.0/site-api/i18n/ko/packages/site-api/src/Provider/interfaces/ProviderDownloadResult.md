---
title: "ProviderDownloadResult"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Provider"
description: "Provider가 선택한 앱과 데스크톱 설정 UI에서 사용할 전달 결과입니다."
displayPath: "Provider"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Provider/interfaces/ProviderDownloadResult.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Provider.ts:619](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L619)

Provider가 선택한 앱과 데스크톱 설정 UI에서 사용할 전달 결과입니다.

## Properties

### appId

> `readonly` **appId**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:621](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L621)

설치되지 않은 경우도 포함해 Provider가 선택한 앱의 식별자입니다.

### result

> `readonly` **result**: [`ExternalAppResult`](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/type-aliases/ExternalAppResult/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/type-aliases/ExternalAppResult/"><code>ExternalAppResult</code></a></span>

정의 위치: [packages/site-api/src/Provider.ts:623](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Provider.ts#L623)

외부 앱 전달 또는 action 실행 요청의 결과입니다.
