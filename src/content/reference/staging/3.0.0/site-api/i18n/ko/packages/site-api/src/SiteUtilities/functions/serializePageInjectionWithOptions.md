---
title: "serializePageInjectionWithOptions()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteUtilities"
description: "함수 호출 문자열과 JSON.stringify로 직렬화한 options를 결합합니다. 실행하거나 클로저를 전달하지 않습니다. 순환 참조와 bigint는 오류를 발생시키며 나머지 비지원 값은 JSON 직렬화 규칙을 따릅니다."
displayPath: "SiteUtilities"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/SiteUtilities/functions/serializePageInjectionWithOptions.md"
symbolKind: "Function"
---
> **serializePageInjectionWithOptions**\<`T`\>(`entryPoint`, `options`): `string`

정의 위치: [packages/site-api/src/SiteUtilities.ts:169](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteUtilities.ts#L169)

함수 호출 문자열과 JSON.stringify로 직렬화한 options를 결합합니다. 실행하거나 클로저를 전달하지 않습니다. 순환 참조와 bigint는 오류를 발생시키며 나머지 비지원 값은 JSON 직렬화 규칙을 따릅니다.

## Type Parameters

### T

`T`

## Parameters

### entryPoint

(`options`) => `unknown`

### options

`T`

## Returns

`string`
