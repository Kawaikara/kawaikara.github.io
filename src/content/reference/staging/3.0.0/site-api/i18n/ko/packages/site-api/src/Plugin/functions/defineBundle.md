---
title: "defineBundle()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "kind를 bundle로 설정하고 생략한 plugins를 빈 배열로 채운 Bundle 정의를 만듭니다. Provider와 Plugin이 모두 없으면 오류입니다. 소유 컬렉션을 복사·동결하지만 설치 시 manifest와 권한에 대한 전체 검증은 별도로 수행됩니다."
displayPath: "Plugin"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/Plugin/functions/defineBundle.md"
symbolKind: "Function"
---
> **defineBundle**(`definition`): [`BundleDefinition`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/BundleDefinition/)

정의 위치: [packages/site-api/src/Plugin.ts:414](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/Plugin.ts#L414)

kind를 bundle로 설정하고 생략한 plugins를 빈 배열로 채운 Bundle 정의를 만듭니다. Provider와 Plugin이 모두 없으면 오류입니다. 소유 컬렉션을 복사·동결하지만 설치 시 manifest와 권한에 대한 전체 검증은 별도로 수행됩니다.

## Parameters

### definition

`Omit`\<[`BundleDefinition`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/BundleDefinition/), `"plugins"` \| `"kind"`\> & `object`

## Returns

[`BundleDefinition`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/BundleDefinition/)
