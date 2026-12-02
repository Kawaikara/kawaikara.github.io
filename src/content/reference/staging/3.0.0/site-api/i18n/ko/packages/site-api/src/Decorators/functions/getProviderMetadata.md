---
title: "getProviderMetadata()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Decorators"
description: "@provider가 생성자에 저장한 메타데이터를 읽습니다. 표시가 없으면 undefined를 반환합니다. 반환값은 저장된 객체이며 수정용 복사본이나 manifest와 병합한 정의가 아닙니다."
displayPath: "Decorators"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Decorators/functions/getProviderMetadata.md"
symbolKind: "Function"
---
> **getProviderMetadata**(`target`): [`ProviderDecoratorMetadata`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderDecoratorMetadata/) \| `undefined`

정의 위치: [packages/site-api/src/Decorators.ts:36](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Decorators.ts#L36)

@provider가 생성자에 저장한 메타데이터를 읽습니다. 표시가 없으면 undefined를 반환합니다. 반환값은 저장된 객체이며 수정용 복사본이나 manifest와 병합한 정의가 아닙니다.

## Parameters

### target

[`ProviderConstructor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderConstructor/)

## Returns

[`ProviderDecoratorMetadata`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderDecoratorMetadata/) \| `undefined`
