---
title: "matchesSiteUrlHost()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteUtilities"
description: "HTTP(S) 주소의 호스트가 허용 목록과 일치하는지 대소문자를 무시하고 검사합니다. 점 경계로 구분된 하위 도메인도 포함합니다. HTTP(S) 호스트 접두사가 없으면 false입니다. 완전한 URL 검증이나 사설망 접근 정책을 대신하지 않습니다."
displayPath: "SiteUtilities"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/SiteUtilities/functions/matchesSiteUrlHost.md"
symbolKind: "Function"
---
> **matchesSiteUrlHost**(`value`, `hosts`): `boolean`

정의 위치: [packages/site-api/src/SiteUtilities.ts:50](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteUtilities.ts#L50)

HTTP(S) 주소의 호스트가 허용 목록과 일치하는지 대소문자를 무시하고 검사합니다. 점 경계로 구분된 하위 도메인도 포함합니다. HTTP(S) 호스트 접두사가 없으면 false입니다. 완전한 URL 검증이나 사설망 접근 정책을 대신하지 않습니다.

## Parameters

### value

`string`

### hosts

readonly `string`[]

## Returns

`boolean`
