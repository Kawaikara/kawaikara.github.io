---
title: "ProviderLocale\\"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Locale"
description: "타입이 있는 번역 key로 언어별 표시 문구 또는 런타임 문구 하나를 조회하는 서비스입니다."
displayPath: "Locale"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Locale/interfaces/ProviderLocale.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/Locale.ts:17](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Locale.ts#L17)

타입이 있는 번역 key로 언어별 표시 문구 또는 런타임 문구 하나를 조회하는 서비스입니다.

## Type Parameters

### Resource

`Resource` *extends* [`ProviderLocaleResource`](/api/staging/3.0.0/site-api/i18n/ko/Locale/type-aliases/ProviderLocaleResource/)

## Methods

### resolve()

> **resolve**(`locale`, `key`, `defaultLocale?`): `string`

정의 위치: [packages/site-api/src/Locale.ts:21](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Locale.ts#L21)

주입 코드 등에서 사용할 문구 하나를 선택합니다. 요청 locale, 같은 기본 언어, defaultLocale, 첫 등록 언어 순으로 비어 있지 않은 문구를 찾습니다. 모두 없으면 오류입니다.

#### Parameters

##### locale

`string` \| `undefined`

##### key

`Extract`\<\{ \[Locale in string \| number \| symbol\]: keyof Resource\[Locale\] \}\[keyof `Resource`\]\>

##### defaultLocale?

`string`

#### Returns

`string`

### text()

> **text**(`key`): [`ProviderLocalizedText`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/)

정의 위치: [packages/site-api/src/Locale.ts:19](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Locale.ts#L19)

지정한 key의 비어 있지 않은 번역들을 모아 Provider 표시 descriptor용 동결 객체를 반환합니다. 어느 언어에도 문구가 없으면 오류입니다.

#### Parameters

##### key

`Extract`\<\{ \[Locale in string \| number \| symbol\]: keyof Resource\[Locale\] \}\[keyof `Resource`\]\>

#### Returns

[`ProviderLocalizedText`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderLocalizedText/)
