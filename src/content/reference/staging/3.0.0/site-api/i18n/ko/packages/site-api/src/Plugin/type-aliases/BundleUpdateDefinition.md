---
title: "BundleUpdateDefinition"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "검증을 마친 뒤 런타임에서 사용하는 Bundle 업데이트 정의입니다."
displayPath: "Plugin"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Plugin/type-aliases/BundleUpdateDefinition.md"
symbolKind: "Type Alias"
---
> **BundleUpdateDefinition** = \{ `type`: `"archive"`; `url`: `string`; \} \| \{ `resolve`: [`BundleUpdateResolver`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/type-aliases/BundleUpdateResolver/); `type`: `"resolver"`; \}

정의 위치: [packages/site-api/src/Plugin.ts:84](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L84)

검증을 마친 뒤 런타임에서 사용하는 Bundle 업데이트 정의입니다.

## Union Members

### Type Literal

\{ `type`: `"archive"`; `url`: `string`; \}

#### type

> `readonly` **type**: `"archive"`

설정 제어나 업데이트 방식 등 해당 합집합의 동작 종류입니다.

#### url

> `readonly` **url**: `string`

이 선언이나 실행 작업이 대상으로 사용하는 URL입니다.

### Type Literal

\{ `resolve`: [`BundleUpdateResolver`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/type-aliases/BundleUpdateResolver/); `type`: `"resolver"`; \}

#### resolve

> `readonly` **resolve**: [`BundleUpdateResolver`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/type-aliases/BundleUpdateResolver/)

현재 환경에 맞는 업데이트 URL을 선택하는 resolver 함수입니다.

#### type

> `readonly` **type**: `"resolver"`

설정 제어나 업데이트 방식 등 해당 합집합의 동작 종류입니다.
