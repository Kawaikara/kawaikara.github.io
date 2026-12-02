---
title: "webPopupPolicy()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteUtilities"
description: "popup과 opener를 사용하는 로그인 흐름을 유지합니다. 빈 주소, about:blank, HTTP(S)는 popup을, 다른 scheme은 deny를 반환합니다. 신뢰 호스트를 검증하는 것이 아니라 scheme 접두사만 검사합니다."
displayPath: "SiteUtilities"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/SiteUtilities/functions/webPopupPolicy.md"
symbolKind: "Function"
---
> **webPopupPolicy**(`url`): [`NewWindowPolicy`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/type-aliases/NewWindowPolicy/)

정의 위치: [packages/site-api/src/SiteUtilities.ts:20](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteUtilities.ts#L20)

popup과 opener를 사용하는 로그인 흐름을 유지합니다. 빈 주소, about:blank, HTTP(S)는 popup을, 다른 scheme은 deny를 반환합니다. 신뢰 호스트를 검증하는 것이 아니라 scheme 접두사만 검사합니다.

## Parameters

### url

`string`

## Returns

[`NewWindowPolicy`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/type-aliases/NewWindowPolicy/)
