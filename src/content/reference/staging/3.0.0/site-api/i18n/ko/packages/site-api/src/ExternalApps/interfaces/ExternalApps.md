---
title: "ExternalApps"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalApps"
description: "Provider용 제한된 외부 앱 서비스입니다. 등록·설치·실행 파일 접근 권한은 없습니다."
displayPath: "ExternalApps"
section: "site-api"
sourceRef: "549a353"
sourcePath: "packages/site-api/src/ExternalApps/interfaces/ExternalApps.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/ExternalApps.ts:83](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L83)

Provider용 제한된 외부 앱 서비스입니다. 등록·설치·실행 파일 접근 권한은 없습니다.

## Methods

### find()

> **find**(`appId`): `Promise`\<[`ExternalAppInfo`](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppInfo/) \| `undefined`\>

정의 위치: [packages/site-api/src/ExternalApps.ts:90](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L90)

매 호출마다 앱 설치 상태를 다시 조회합니다.

#### Parameters

##### appId

`string`

안정적인 앱 식별자입니다.

#### Returns

`Promise`\<[`ExternalAppInfo`](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppInfo/) \| `undefined`\>

공개 메타데이터이며 알 수 없거나 현재 미설치면 undefined입니다.

#### Throws

예상하지 못한 조회 실패 시 예외입니다.

### request()

> **request**(`appId`, `request`): `Promise`\<[`ExternalAppResult`](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/type-aliases/ExternalAppResult/)\>

정의 위치: [packages/site-api/src/ExternalApps.ts:98](https://github.com/fabyday/kawaikara/blob/549a353/packages/site-api/src/ExternalApps.ts#L98)

사용 가능 여부를 다시 검증하고 버전이 있는 adapter action을 전달합니다.

#### Parameters

##### appId

`string`

Provider가 선택한 앱입니다.

##### request

[`ExternalAppRequest`](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppRequest/)

adapter의 action 식별자와 선택적 입력입니다.

#### Returns

`Promise`\<[`ExternalAppResult`](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/type-aliases/ExternalAppResult/)\>

전달 결과이며 미설치·비활성 action은 일반 실패 결과입니다.

#### Throws

앱 탐색·실행에서 adapter 오류가 발생하면 예외입니다.
