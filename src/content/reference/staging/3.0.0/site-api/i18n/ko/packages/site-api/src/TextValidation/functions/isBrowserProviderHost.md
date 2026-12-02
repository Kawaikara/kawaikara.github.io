---
title: "isBrowserProviderHost()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · TextValidation"
description: "브라우저 카탈로그의 호스트가 소문자 다중 도메인 형식인지 검사합니다. 마지막 라벨은 영문 263자입니다. DNS 존재 여부는 조회하지 않습니다."
displayPath: "TextValidation"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/TextValidation/functions/isBrowserProviderHost.md"
symbolKind: "Function"
---
> **isBrowserProviderHost**(`value`): `boolean`

정의 위치: [packages/site-api/src/TextValidation.ts:32](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/TextValidation.ts#L32)

브라우저 카탈로그의 호스트가 소문자 다중 도메인 형식인지 검사합니다. 마지막 라벨은 영문 2~63자입니다. DNS 존재 여부는 조회하지 않습니다.

## Parameters

### value

`string`

## Returns

`boolean`
