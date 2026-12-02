---
title: "setRequestHeader()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteUtilities"
description: "전달한 헤더 객체를 직접 수정합니다. 대소문자만 다른 기존 이름이 있으면 첫 번째 이름을 재사용합니다. 요청을 전송하거나 값의 안전성을 검사하지 않으므로 호출자가 대상과 값을 검증해야 합니다."
displayPath: "SiteUtilities"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/SiteUtilities/functions/setRequestHeader.md"
symbolKind: "Function"
---
> **setRequestHeader**(`headers`, `name`, `value`): `void`

정의 위치: [packages/site-api/src/SiteUtilities.ts:101](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteUtilities.ts#L101)

전달한 헤더 객체를 직접 수정합니다. 대소문자만 다른 기존 이름이 있으면 첫 번째 이름을 재사용합니다. 요청을 전송하거나 값의 안전성을 검사하지 않으므로 호출자가 대상과 값을 검증해야 합니다.

## Parameters

### headers

`Record`\<`string`, `string`\>

### name

`string`

### value

`string`

## Returns

`void`
