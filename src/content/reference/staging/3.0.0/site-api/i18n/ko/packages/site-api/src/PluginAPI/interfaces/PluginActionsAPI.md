---
title: "PluginActionsAPI"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PluginAPI"
description: "이름 공간이 있는 명시적 action id를 사용합니다. 중복 소유자는 거부됩니다."
displayPath: "PluginAPI"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/PluginAPI/interfaces/PluginActionsAPI.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/PluginAPI.ts:63](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L63)

이름 공간이 있는 명시적 action id를 사용합니다. 중복 소유자는 거부됩니다.

## Extends

- [`SiteActions`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteActions/)

## Methods

### createUrl()

> **createUrl**(`action`): `string`

정의 위치: [packages/site-api/src/SiteContext.ts:130](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L130)

안정적인 action id에 대한 호스트 처리 URL을 만듭니다. 페이지가 이 URL로 이동하면 등록된 Plugin handler 또는 Provider.onAction으로 연결됩니다. URL 생성만으로 action을 실행하지는 않습니다.

#### Parameters

##### action

`string`

#### Returns

`string`

#### Inherited from

[`SiteActions`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteActions/).[`createUrl`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/SiteActions/#createurl)

### register()

> **register**(`id`, `handler`): [`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/)

정의 위치: [packages/site-api/src/PluginAPI.ts:65](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/PluginAPI.ts#L65)

Provider나 Electron 메서드를 덮어쓰지 않고 action handler를 등록합니다. 반환한 Disposable을 해제하면 해당 handler 등록이 취소됩니다.

#### Parameters

##### id

`string`

##### handler

() => `void` \| `Promise`\<`void`\>

#### Returns

[`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/)
