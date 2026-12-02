---
title: "defineProviderLocale()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Locale"
description: "locale.json에서 읽은 사전을 타입이 있는 text/resolve 서비스로 감쌉니다. 언어가 하나도 없으면 오류입니다. key의 유효성은 타입으로 제한하며 실제 문구 누락은 조회할 때 검사합니다."
displayPath: "Locale"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Locale/functions/defineProviderLocale.md"
symbolKind: "Function"
---
> **defineProviderLocale**\<`Resource`\>(`resource`): [`ProviderLocale`](/api/staging/3.0.0/site-api/i18n/ko/Locale/interfaces/ProviderLocale/)\<`Resource`\>

정의 위치: [packages/site-api/src/Locale.ts:29](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Locale.ts#L29)

locale.json에서 읽은 사전을 타입이 있는 text/resolve 서비스로 감쌉니다. 언어가 하나도 없으면 오류입니다. key의 유효성은 타입으로 제한하며 실제 문구 누락은 조회할 때 검사합니다.

## Type Parameters

### Resource

`Resource` *extends* `Readonly`\<`Record`\<`string`, `Readonly`\<`Record`\<`string`, `string`\>\>\>\>

## Parameters

### resource

`Resource`

## Returns

[`ProviderLocale`](/api/staging/3.0.0/site-api/i18n/ko/Locale/interfaces/ProviderLocale/)\<`Resource`\>
