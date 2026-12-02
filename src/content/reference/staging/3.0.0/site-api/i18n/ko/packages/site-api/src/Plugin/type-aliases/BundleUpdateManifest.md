---
title: "BundleUpdateManifest"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "최상위 Bundle manifest에 저장하는 업데이트 선언입니다."
displayPath: "Plugin"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/Plugin/type-aliases/BundleUpdateManifest.md"
symbolKind: "Type Alias"
---
> **BundleUpdateManifest** = \{ `type`: `"archive"`; `url`: `string`; \} \| \{ `main`: `string`; `type`: `"resolver"`; \}

정의 위치: [packages/site-api/src/Plugin.ts:69](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/Plugin.ts#L69)

최상위 Bundle manifest에 저장하는 업데이트 선언입니다.

## Union Members

### Type Literal

\{ `type`: `"archive"`; `url`: `string`; \}

#### type

> `readonly` **type**: `"archive"`

설정 제어나 업데이트 방식 등 해당 합집합의 동작 종류입니다.

#### url

> `readonly` **url**: `string`

인증정보를 포함하지 않으며 ZIP 호환 .kawai 파일을 반환하는 HTTPS URL입니다.

### Type Literal

\{ `main`: `string`; `type`: `"resolver"`; \}

#### main

> `readonly` **main**: `string`

Bundle 루트를 기준으로 지정하는 컴파일된 CommonJS resolver 파일입니다.

#### type

> `readonly` **type**: `"resolver"`

설정 제어나 업데이트 방식 등 해당 합집합의 동작 종류입니다.
