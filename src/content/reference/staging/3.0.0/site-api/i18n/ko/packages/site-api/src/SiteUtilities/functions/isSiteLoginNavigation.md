---
title: "isSiteLoginNavigation()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteUtilities"
description: "HTTP(S) 호스트와 pathname으로 로그인 이동을 판별합니다. 호스트는 앞의 www.를 무시하며 하위 도메인도 허용합니다. 경로는 완전 일치 또는 바로 뒤에 슬래시가 붙은 하위 경로만 일치합니다. 잘못된 URL과 다른 scheme은 false이며 query는 비교하지 않습니다."
displayPath: "SiteUtilities"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/SiteUtilities/functions/isSiteLoginNavigation.md"
symbolKind: "Function"
---
> **isSiteLoginNavigation**(`value`, `hosts`, `paths`): `boolean`

정의 위치: [packages/site-api/src/SiteUtilities.ts:68](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteUtilities.ts#L68)

HTTP(S) 호스트와 pathname으로 로그인 이동을 판별합니다. 호스트는 앞의 www.를 무시하며 하위 도메인도 허용합니다. 경로는 완전 일치 또는 바로 뒤에 슬래시가 붙은 하위 경로만 일치합니다. 잘못된 URL과 다른 scheme은 false이며 query는 비교하지 않습니다.

## Parameters

### value

`string`

### hosts

readonly `string`[]

### paths

readonly `string`[]

## Returns

`boolean`
