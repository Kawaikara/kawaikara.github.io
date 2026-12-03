---
title: "createLoginControlInjection()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteUtilities"
description: "페이지의 로그인 버튼을 외부 로그인 action에 연결할 스크립트를 만듭니다. createExternalLoginFlow가 활성 Provider의 SitePagePipeline에 등록합니다. Netflix·CoupangPlay Provider도 이 flow를 만들며 내부 installLoginControl을 직접 실행하지 않습니다."
displayPath: "SiteUtilities"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/SiteUtilities/functions/createLoginControlInjection.md"
symbolKind: "Function"
---
> **createLoginControlInjection**(`options`): `string`

정의 위치: [packages/site-api/src/SiteUtilities.ts:195](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteUtilities.ts#L195)

페이지의 로그인 버튼을 외부 로그인 action에 연결할 스크립트를 만듭니다. createExternalLoginFlow가 활성 Provider의 SitePagePipeline에 등록합니다. Netflix·CoupangPlay Provider도 이 flow를 만들며 내부 installLoginControl을 직접 실행하지 않습니다.

## Parameters

### options

[`SiteLoginControlInjectionOptions`](/api/staging/3.0.0/site-api/i18n/ko/SiteUtilities/interfaces/SiteLoginControlInjectionOptions/)

## Returns

`string`
