---
title: "createChromiumClientHints()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteUtilities"
description: "전달한 User-Agent의 Chrome 주 버전으로 기본 Sec-CH-UA 값을 만듭니다. Chrome·Chromium 버전을 찾지 못하거나 안전한 정수로 해석할 수 없으면 undefined를 반환합니다."
displayPath: "SiteUtilities"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/SiteUtilities/functions/createChromiumClientHints.md"
symbolKind: "Function"
---
> **createChromiumClientHints**(`userAgent`): `string` \| `undefined`

정의 위치: [packages/site-api/src/SiteUtilities.ts:122](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/SiteUtilities.ts#L122)

전달한 User-Agent의 Chrome 주 버전으로 기본 Sec-CH-UA 값을 만듭니다. Chrome·Chromium 버전을 찾지 못하거나 안전한 정수로 해석할 수 없으면 undefined를 반환합니다.

## Parameters

### userAgent

`string`

## Returns

`string` \| `undefined`
