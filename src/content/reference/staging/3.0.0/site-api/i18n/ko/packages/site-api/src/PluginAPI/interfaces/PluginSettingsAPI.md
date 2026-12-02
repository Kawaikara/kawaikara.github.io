---
title: "PluginSettingsAPI"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PluginAPI"
description: "이 Plugin이 선언한 저장 설정과 유효한 기본값을 제공합니다."
displayPath: "PluginAPI"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/PluginAPI/interfaces/PluginSettingsAPI.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/PluginAPI.ts:69](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/PluginAPI.ts#L69)

이 Plugin이 선언한 저장 설정과 유효한 기본값을 제공합니다.

## Methods

### get()

> **get**(): [`ProviderSettings`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderSettings/)

정의 위치: [packages/site-api/src/PluginAPI.ts:71](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/PluginAPI.ts#L71)

현재 설정의 분리된 스냅샷을 반환합니다. 앱 환경설정 원본 객체가 아니므로 반환값 수정으로 설정을 저장할 수 없습니다.

#### Returns

[`ProviderSettings`](/api/staging/3.0.0/site-api/i18n/ko/Provider/type-aliases/ProviderSettings/)

### onChanged()

> **onChanged**(`listener`): [`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/)

정의 위치: [packages/site-api/src/PluginAPI.ts:73](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/PluginAPI.ts#L73)

활성화 중 발생하는 설정 저장을 관찰하고 구독 해제 handle을 반환합니다. 초기값을 다시 전달하지 않으므로 activate()에서는 get()을 사용합니다.

#### Parameters

##### listener

(`settings`) => `void` \| `Promise`\<`void`\>

#### Returns

[`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/)
