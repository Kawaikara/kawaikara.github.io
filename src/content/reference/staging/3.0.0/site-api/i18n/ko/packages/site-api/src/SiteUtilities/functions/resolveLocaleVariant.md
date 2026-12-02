---
title: "resolveLocaleVariant()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteUtilities"
description: "locale의 언어 부분을 대소문자와 하이픈·밑줄 구분에 관계없이 읽어 ko 또는 ja 값을 고릅니다. 해당 값이 없거나 다른 언어면 default를 사용합니다. 결과는 복사본이 아니라 원래 값의 참조입니다."
displayPath: "SiteUtilities"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/SiteUtilities/functions/resolveLocaleVariant.md"
symbolKind: "Function"
---
> **resolveLocaleVariant**\<`T`\>(`locale`, `variants`): `T`

정의 위치: [packages/site-api/src/SiteUtilities.ts:138](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteUtilities.ts#L138)

locale의 언어 부분을 대소문자와 하이픈·밑줄 구분에 관계없이 읽어 ko 또는 ja 값을 고릅니다. 해당 값이 없거나 다른 언어면 default를 사용합니다. 결과는 복사본이 아니라 원래 값의 참조입니다.

## Type Parameters

### T

`T`

## Parameters

### locale

`string` \| `undefined`

### variants

#### default

`T`

요청한 언어에 별도 값이 없을 때 사용하는 기본값입니다.

#### ja?

`T`

일본어를 선택했을 때 사용할 선택적 값입니다.

#### ko?

`T`

한국어를 선택했을 때 사용할 선택적 값입니다.

## Returns

`T`
