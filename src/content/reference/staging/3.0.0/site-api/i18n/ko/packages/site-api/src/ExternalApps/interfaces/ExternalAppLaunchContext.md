---
title: "ExternalAppLaunchContext"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalApps"
description: "외부 앱 전달을 준비할 때 권한 검사를 거쳐 제공하는 자원입니다."
displayPath: "ExternalApps"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/ExternalApps/interfaces/ExternalAppLaunchContext.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/ExternalApps.ts:115](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L115)

외부 앱 전달을 준비할 때 권한 검사를 거쳐 제공하는 자원입니다.

## Properties

### callback

> `readonly` **callback**: [`ExternalAppCallback`](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppCallback/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppCallback/"><code>ExternalAppCallback</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:117](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L117)

수신 외부 앱에 전달할 callback 접근 정보입니다.

## Methods

### getUrl()

> **getUrl**(`permissionId`): `string`

정의 위치: [packages/site-api/src/ExternalApps.ts:121](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L121)

resource.url 권한을 다시 확인한 뒤 현재 호출의 URL을 읽습니다.

#### Parameters

##### permissionId

`string`

#### Returns

`string`

### hasPermission()

> **hasPermission**(`permissionId`): `boolean`

정의 위치: [packages/site-api/src/ExternalApps.ts:119](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L119)

선언된 permissionId의 현재 동의 상태를 확인합니다.

#### Parameters

##### permissionId

`string`

#### Returns

`boolean`
