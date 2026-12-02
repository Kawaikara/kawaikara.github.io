---
title: "SiteLogger"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · SiteContext"
description: "현재 연동의 범위가 부착된 로그 서비스입니다. 로그와 실제 작업 성공·실패 결과는 별개입니다."
displayPath: "SiteContext"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/SiteContext/interfaces/SiteLogger.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/SiteContext.ts:247](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L247)

현재 연동의 범위가 부착된 로그 서비스입니다. 로그와 실제 작업 성공·실패 결과는 별개입니다.

## Methods

### debug()

> **debug**(`message`, ...`args`): `void`

정의 위치: [packages/site-api/src/SiteContext.ts:252](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L252)

현재 연동의 로그 범위에 debug 진단을 기록합니다. 인자는 작게 유지하고 인증정보·쿠키·주입 소스 전체를 제외하세요.

#### Parameters

##### message

`string`

##### args

...`unknown`[]

#### Returns

`void`

### error()

> **error**(`message`, ...`args`): `void`

정의 위치: [packages/site-api/src/SiteContext.ts:267](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L267)

현재 연동의 실패한 작업을 기록합니다. 호출자가 실패 결과를 알아야 할 때 예외나 실패 반환을 대신하지는 않습니다.

#### Parameters

##### message

`string`

##### args

...`unknown`[]

#### Returns

`void`

***

### info()

> **info**(`message`, ...`args`): `void`

정의 위치: [packages/site-api/src/SiteContext.ts:257](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L257)

현재 연동의 정상 생명주기나 사용자 action의 주요 지점을 기록합니다. 매 프레임이나 반복 polling마다 기록하지 마세요.

#### Parameters

##### message

`string`

##### args

...`unknown`[]

#### Returns

`void`

***

### warn()

> **warn**(`message`, ...`args`): `void`

정의 위치: [packages/site-api/src/SiteContext.ts:262](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/SiteContext.ts#L262)

복구 가능한 실패나 기능 저하를 작업 문맥과 함께 기록합니다. 로그 자체가 호출자 대신 예외를 던지거나 재시도하지는 않습니다.

#### Parameters

##### message

`string`

##### args

...`unknown`[]

#### Returns

`void`
