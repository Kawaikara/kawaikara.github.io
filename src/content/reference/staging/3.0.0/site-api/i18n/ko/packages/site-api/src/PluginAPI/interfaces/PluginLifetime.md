---
title: "PluginLifetime"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PluginAPI"
description: "앱은 Plugin의 비동기 정리보다 먼저 권한을 회수합니다."
displayPath: "PluginAPI"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/PluginAPI/interfaces/PluginLifetime.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/PluginAPI.ts:79](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L79)

앱은 Plugin의 비동기 정리보다 먼저 권한을 회수합니다.

## Properties

### signal

> `readonly` **signal**: `AbortSignal`
>
> <span class="type-reference"><span class="type-reference-label">TYPE</span><code>AbortSignal</code></span>

정의 위치: [packages/site-api/src/PluginAPI.ts:81](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L81)

비활성화, 활성화 실패, Provider 종료 시 취소되는 신호입니다.

## Methods

### track()

> **track**\<`T`\>(`disposable`): `T`

정의 위치: [packages/site-api/src/PluginAPI.ts:83](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L83)

자원을 호스트 정리 범위에 등록하고 같은 객체를 반환합니다. Plugin이 deactivate()를 구현하지 않아도 호스트가 해제를 추적합니다.

#### Type Parameters

##### T

`T` *extends* [`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/)

#### Parameters

##### disposable

`T`

#### Returns

`T`
