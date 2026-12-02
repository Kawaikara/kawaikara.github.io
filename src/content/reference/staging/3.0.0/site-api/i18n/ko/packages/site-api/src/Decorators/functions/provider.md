---
title: "provider()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Decorators"
description: "Provider 생성자에 런타임 메타데이터의 동결된 복사본을 부착하고 같은 생성자를 반환합니다. 인스턴스를 만들거나 manifest 권한을 부여하지 않습니다. 메타데이터 속성은 다시 쓰거나 재정의할 수 없습니다."
displayPath: "Decorators"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Decorators/functions/provider.md"
symbolKind: "Function"
---
> **provider**(`metadata?`): \<`T`\>(`target`) => `T`

정의 위치: [packages/site-api/src/Decorators.ts:18](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Decorators.ts#L18)

Provider 생성자에 런타임 메타데이터의 동결된 복사본을 부착하고 같은 생성자를 반환합니다. 인스턴스를 만들거나 manifest 권한을 부여하지 않습니다. 메타데이터 속성은 다시 쓰거나 재정의할 수 없습니다.

## Parameters

### metadata?

[`ProviderDecoratorMetadata`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderDecoratorMetadata/) = `{}`

## Returns

\<`T`\>(`target`) => `T`
