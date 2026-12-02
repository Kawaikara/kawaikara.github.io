---
title: "SiteActions"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "페이지에서 앱의 action 처리로 연결할 URL을 생성하는 서비스입니다."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteActions.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/SiteContext.ts:124](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L124)

페이지에서 앱의 action 처리로 연결할 URL을 생성하는 서비스입니다.

## Extended by

- [`PluginActionsAPI`](/api/staging/3.0.0/site-api/i18n/ko/PluginAPI/interfaces/PluginActionsAPI/)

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
