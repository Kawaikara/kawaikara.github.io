---
title: "createExternalLoginFlow()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalLoginFlow"
description: "로그인 버튼 연결을 page pipeline에 등록하고 중복 로그인 방지·완료 후 재주입·진단을 관리합니다. script-injection이 없으면 오류입니다. 반환한 flow를 subscriptions에 등록해 페이지 hook을 정리하세요. dispose는 등록을 해제하며 이미 시작한 로그인 Promise를 강제로 중단하지 않습니다."
displayPath: "ExternalLoginFlow"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/ExternalLoginFlow/functions/createExternalLoginFlow.md"
symbolKind: "Function"
---
> **createExternalLoginFlow**(`context`, `options`): [`SiteExternalLoginFlow`](/api/staging/3.0.0/site-api/i18n/ko/ExternalLoginFlow/interfaces/SiteExternalLoginFlow/)

정의 위치: [packages/site-api/src/ExternalLoginFlow.ts:40](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalLoginFlow.ts#L40)

로그인 버튼 연결을 page pipeline에 등록하고 중복 로그인 방지·완료 후 재주입·진단을 관리합니다. script-injection이 없으면 오류입니다. 반환한 flow를 subscriptions에 등록해 페이지 hook을 정리하세요. dispose는 등록을 해제하며 이미 시작한 로그인 Promise를 강제로 중단하지 않습니다.

## Parameters

### context

[`SiteContext`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteContext/)

### options

[`SiteExternalLoginFlowOptions`](/api/staging/3.0.0/site-api/i18n/ko/ExternalLoginFlow/interfaces/SiteExternalLoginFlowOptions/)

## Returns

[`SiteExternalLoginFlow`](/api/staging/3.0.0/site-api/i18n/ko/ExternalLoginFlow/interfaces/SiteExternalLoginFlow/)
