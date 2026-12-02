---
title: "resolveWebExtensionProvider()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "URL과 일치하는 선언 도메인 중 가장 긴 것을 선택하고 동률이면 Provider id 순으로 결정합니다. 잘못된 URL, 비HTTP(S), 인증정보, 비기본 포트, 8192자를 넘는 주소는 undefined입니다."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/WebExtension/functions/resolveWebExtensionProvider.md"
symbolKind: "Function"
---
> **resolveWebExtensionProvider**(`providers`, `value`): [`WebExtensionProvider`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionProvider/) \| `undefined`

정의 위치: [packages/site-api/src/WebExtension.ts:475](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/WebExtension.ts#L475)

URL과 일치하는 선언 도메인 중 가장 긴 것을 선택하고 동률이면 Provider id 순으로 결정합니다. 잘못된 URL, 비HTTP(S), 인증정보, 비기본 포트, 8192자를 넘는 주소는 undefined입니다.

## Parameters

### providers

readonly [`WebExtensionProvider`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionProvider/)[]

### value

`string`

## Returns

[`WebExtensionProvider`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionProvider/) \| `undefined`
