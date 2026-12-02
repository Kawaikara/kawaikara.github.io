---
title: "defineProvider()"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · Plugin"
description: "Provider 생성자, manifest, 번역 문구, 자식 Plugin을 동결된 정의로 묶습니다. 소유 배열과 번역 사전을 복사합니다. Viewer를 열거나 설치 파일을 검증하지 않습니다."
displayPath: "Plugin"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/Plugin/functions/defineProvider.md"
symbolKind: "Function"
---
> **defineProvider**(`definition`): [`ProviderDefinition`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/ProviderDefinition/)

정의 위치: [packages/site-api/src/Plugin.ts:365](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/Plugin.ts#L365)

Provider 생성자, manifest, 번역 문구, 자식 Plugin을 동결된 정의로 묶습니다. 소유 배열과 번역 사전을 복사합니다. Viewer를 열거나 설치 파일을 검증하지 않습니다.

## Parameters

### definition

#### localization?

`Readonly`\<`Record`\<`string`, `Readonly`\<`Record`\<`string`, `string`\>\>\>\>

Provider의 언어별 번역 문구 사전입니다.

#### manifest

[`ProviderManifest`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/ProviderManifest/)

소유 디렉터리에서 읽은 설치·식별 메타데이터입니다.

#### plugins?

readonly [`PluginDefinition`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/PluginDefinition/)[]

소유 범위에 등록할 Plugin 목록입니다.

#### provider

[`ProviderConstructor`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderConstructor/)

해당 정의의 Provider 생성자 또는 활성화 context입니다. 선언된 타입에 따라 사용하세요.

## Returns

[`ProviderDefinition`](/api/staging/3.0.0/site-api/i18n/ko/Plugin/interfaces/ProviderDefinition/)
