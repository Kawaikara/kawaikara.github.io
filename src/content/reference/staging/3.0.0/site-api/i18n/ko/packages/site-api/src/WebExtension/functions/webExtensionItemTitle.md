---
title: "webExtensionItemTitle()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · WebExtension"
description: "완전한 locale, 기본 언어, 같은 언어의 다른 지역 번역, 기본 title 순으로 표시 문구를 찾습니다. 빈 번역은 다음 후보로 넘어갑니다."
displayPath: "WebExtension"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/WebExtension/functions/webExtensionItemTitle.md"
symbolKind: "Function"
---
> **webExtensionItemTitle**(`item`, `locale`): `string`

정의 위치: [packages/site-api/src/WebExtension.ts:146](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/WebExtension.ts#L146)

완전한 locale, 기본 언어, 같은 언어의 다른 지역 번역, 기본 title 순으로 표시 문구를 찾습니다. 빈 번역은 다음 후보로 넘어갑니다.

## Parameters

### item

[`WebExtensionLabel`](/api/staging/3.0.0/site-api/i18n/ko/WebExtension/interfaces/WebExtensionLabel/)

### locale

`string`

## Returns

`string`
