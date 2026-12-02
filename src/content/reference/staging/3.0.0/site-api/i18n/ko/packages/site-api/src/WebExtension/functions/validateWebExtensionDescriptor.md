---
title: "validateWebExtensionDescriptor()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "브라우저 adapter와 앱 양쪽에서 descriptor를 검증합니다. 버전, action 정의, 설정 참조, context, DOM 규칙 중 하나라도 유효하지 않으면 예외를 발생시킵니다. 성공 시 원본 값을 변경하지 않고 TypeScript 타입을 좁힙니다."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/WebExtension/functions/validateWebExtensionDescriptor.md"
symbolKind: "Function"
---
> **validateWebExtensionDescriptor**(`value`): `asserts value is WebExtensionDescriptor`

정의 위치: [packages/site-api/src/WebExtension.ts:275](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L275)

브라우저 adapter와 앱 양쪽에서 descriptor를 검증합니다. 버전, action 정의, 설정 참조, context, DOM 규칙 중 하나라도 유효하지 않으면 예외를 발생시킵니다. 성공 시 원본 값을 변경하지 않고 TypeScript 타입을 좁힙니다.

## Parameters

### value

`unknown`

## Returns

`asserts value is WebExtensionDescriptor`
