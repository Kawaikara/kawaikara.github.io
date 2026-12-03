---
title: "validateWebExtensionProviders()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "Provider 카탈로그 배열의 식별자 중복, 표시 이름, 호스트, 아이콘과 descriptor를 검증합니다. 잘못된 항목은 예외입니다. Provider 개수 자체에는 상한을 두지 않습니다."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/WebExtension/functions/validateWebExtensionProviders.md"
symbolKind: "Function"
---
> **validateWebExtensionProviders**(`value`): `asserts value is WebExtensionProvider[]`

정의 위치: [packages/site-api/src/WebExtension.ts:422](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L422)

Provider 카탈로그 배열의 식별자 중복, 표시 이름, 호스트, 아이콘과 descriptor를 검증합니다. 잘못된 항목은 예외입니다. Provider 개수 자체에는 상한을 두지 않습니다.

## Parameters

### value

`unknown`

## Returns

`asserts value is WebExtensionProvider[]`
