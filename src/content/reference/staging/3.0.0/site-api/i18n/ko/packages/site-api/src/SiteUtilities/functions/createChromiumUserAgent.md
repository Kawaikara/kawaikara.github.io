---
title: "createChromiumUserAgent()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteUtilities"
description: "User-Agent에서 공백으로 시작하는 Electron/버전 및 kawaikara/버전 토큰을 제거하고 양끝 공백을 정리합니다. 나머지 토큰은 유지합니다. Chrome 버전을 새로 만들거나 요청 헤더를 직접 적용하지 않습니다."
displayPath: "SiteUtilities"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/SiteUtilities/functions/createChromiumUserAgent.md"
symbolKind: "Function"
---
> **createChromiumUserAgent**(`userAgent`): `string`

정의 위치: [packages/site-api/src/SiteUtilities.ts:117](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteUtilities.ts#L117)

User-Agent에서 공백으로 시작하는 Electron/버전 및 kawaikara/버전 토큰을 제거하고 양끝 공백을 정리합니다. 나머지 토큰은 유지합니다. Chrome 버전을 새로 만들거나 요청 헤더를 직접 적용하지 않습니다.

## Parameters

### userAgent

`string`

## Returns

`string`
