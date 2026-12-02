---
title: "SiteExternalBrowser"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "임시 외부 브라우저 로그인과 종료를 요청하는 호스트 서비스입니다."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "e8b28d4"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteExternalBrowser.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/SiteContext.ts:76](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L76)

임시 외부 브라우저 로그인과 종료를 요청하는 호스트 서비스입니다.

## Methods

### close()

> **close**(): `Promise`\<`void`\>

정의 위치: [packages/site-api/src/SiteContext.ts:88](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L88)

호스트에 현재 임시 로그인 브라우저 종료를 요청하고 종료 처리를 기다립니다. 자원 정리이며 로그인 성공을 보고하는 수단이 아닙니다.

#### Returns

`Promise`\<`void`\>

### login()

> **login**(`options`): `Promise`\<[`ExternalLoginResult`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/type-aliases/ExternalLoginResult/)\>

정의 위치: [packages/site-api/src/SiteContext.ts:83](https://github.com/fabyday/kawaikara/blob/e8b28d4/packages/site-api/src/SiteContext.ts#L83)

임시 외부 로그인 브라우저를 열고 options에 따라 완료 쿠키를 동기화합니다. completed 또는 cancelled로 끝나며 초기화·필수 쿠키·엄격한 동기화 검사가 실패하면 거절될 수 있습니다. cancelled는 인증 성공이 아닙니다.

#### Parameters

##### options

[`ExternalLoginOptions`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/interfaces/ExternalLoginOptions/)

#### Returns

`Promise`\<[`ExternalLoginResult`](/api/staging/3.0.0/site-api/i18n/ko/SiteContext/type-aliases/ExternalLoginResult/)\>
