---
title: "CapabilityRegistry"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PluginAPI"
description: "구체적인 Provider·Plugin 클래스 참조 대신 계약을 통해 서비스를 공유합니다."
displayPath: "PluginAPI"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/PluginAPI/interfaces/CapabilityRegistry.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/PluginAPI.ts:41](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L41)

구체적인 Provider·Plugin 클래스 참조 대신 계약을 통해 서비스를 공유합니다.

## Methods

### get()

> **get**\<`T`\>(`token`): `T` \| `undefined`

정의 위치: [packages/site-api/src/PluginAPI.ts:48](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L48)

지원되는 구현의 메서드 전용 facade를 반환하고 없으면 undefined입니다. 등록이 해제되면 이전 facade의 권한도 회수되므로 생명주기 밖에서 보관해 사용하지 마세요.

#### Type Parameters

##### T

`T` *extends* `object`

#### Parameters

##### token

[`CapabilityToken`](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/CapabilityToken/)\<`T`\>

#### Returns

`T` \| `undefined`

### provide()

> **provide**\<`T`\>(`token`, `implementation`): [`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/)

정의 위치: [packages/site-api/src/PluginAPI.ts:43](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L43)

token과 구현을 등록하고 등록 취소용 Disposable을 반환합니다. 같은 id·version을 중복 소유할 수 없습니다.

#### Type Parameters

##### T

`T` *extends* `object`

#### Parameters

##### token

[`CapabilityToken`](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/CapabilityToken/)\<`T`\>

##### implementation

`T`

#### Returns

[`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/)
