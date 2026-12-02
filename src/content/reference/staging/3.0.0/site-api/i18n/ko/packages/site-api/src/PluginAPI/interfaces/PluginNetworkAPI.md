---
title: "PluginNetworkAPI"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · PluginAPI"
description: "앱이 관리하는 요청 hook입니다. priority가 높은 순서로 실행하며 취소가 항상 우선합니다."
displayPath: "PluginAPI"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/PluginAPI/interfaces/PluginNetworkAPI.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/PluginAPI.ts:52](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/PluginAPI.ts#L52)

앱이 관리하는 요청 hook입니다. priority가 높은 순서로 실행하며 취소가 항상 우선합니다.

## Methods

### onBeforeRequest()

> **onBeforeRequest**(`handler`, `priority?`): [`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/)

정의 위치: [packages/site-api/src/PluginAPI.ts:54](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/PluginAPI.ts#L54)

전송 전 요청 handler를 등록하고 해제 handle을 반환합니다. 모든 hook은 원본 요청을 관찰하고 첫 번째 redirect가 선택됩니다.

#### Parameters

##### handler

(`request`) => [`SiteRequestRedirect`](/api/staging/3.0.0/site-api/i18n/ko/Provider/interfaces/SiteRequestRedirect/) \| `undefined`

##### priority?

`number`

#### Returns

[`Disposable`](/api/staging/3.0.0/site-api/i18n/ko/Disposable/interfaces/Disposable/)
