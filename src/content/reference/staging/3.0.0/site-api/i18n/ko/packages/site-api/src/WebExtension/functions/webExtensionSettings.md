---
title: "webExtensionSettings()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "사용자가 선택한 설정 객체에 선언된 boolean key만 있는지 검증하고 누락된 key는 Provider 기본값으로 채운 새 객체를 반환합니다. 알 수 없는 key나 boolean이 아닌 값은 오류입니다."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/WebExtension/functions/webExtensionSettings.md"
symbolKind: "Function"
---
> **webExtensionSettings**(`provider`, `value`): `Record`\<`string`, `boolean`\>

정의 위치: [packages/site-api/src/WebExtension.ts:454](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/WebExtension.ts#L454)

사용자가 선택한 설정 객체에 선언된 boolean key만 있는지 검증하고 누락된 key는 Provider 기본값으로 채운 새 객체를 반환합니다. 알 수 없는 key나 boolean이 아닌 값은 오류입니다.

## Parameters

### provider

[`WebExtensionDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionDescriptor/)

### value

`unknown`

## Returns

`Record`\<`string`, `boolean`\>
