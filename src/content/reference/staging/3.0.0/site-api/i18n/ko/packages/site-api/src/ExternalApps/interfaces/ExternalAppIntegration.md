---
title: "ExternalAppIntegration"
channel: "staging"
appVersion: "3.0.0"
siteApiVersion: "1.0.0"
category: "Site API · ExternalApps"
description: "Provider가 소유하는 외부 앱 프로토콜 adapter입니다. 호스트는 탐색·네이티브 실행·callback·자원 권한을 제공합니다. 로드한 Bundle에 포함된 코드만 구현하며 manifest가 실행 코드를 제공하지 않습니다."
displayPath: "ExternalApps"
section: "site-api"
sourceRef: "5170c4d"
sourcePath: "packages/site-api/src/ExternalApps/interfaces/ExternalAppIntegration.md"
symbolKind: "Interface"
---
정의 위치: [packages/site-api/src/ExternalApps.ts:129](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L129)

Provider가 소유하는 외부 앱 프로토콜 adapter입니다. 호스트는 탐색·네이티브 실행·callback·자원 권한을 제공합니다. 로드한 Bundle에 포함된 코드만 구현하며 manifest가 실행 코드를 제공하지 않습니다.

## Properties

### descriptor

> `readonly` **descriptor**: [`ExternalAppDescriptor`](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppDescriptor/)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · Kawaikara</span><a class="type-reference-link" href="/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppDescriptor/"><code>ExternalAppDescriptor</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:131](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L131)

외부 앱이 정의하는 식별자·action·권한 요구사항입니다.

### protocol

> `readonly` **protocol**: [`string`](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)
>
> <span class="type-reference"><span class="type-reference-label">TYPE · TypeScript</span><a class="type-reference-link" href="https://www.typescriptlang.org/docs/handbook/2/everyday-types.html"><code>string</code></a></span>

정의 위치: [packages/site-api/src/ExternalApps.ts:133](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L133)

등록된 전용 URL scheme입니다. http·file 같은 범용 scheme은 금지됩니다.

## Methods

### createLaunchUrl()

> **createLaunchUrl**(`request`, `context`): `string`

정의 위치: [packages/site-api/src/ExternalApps.ts:141](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L141)

범위가 제한된 호스트 자원만 사용해 앱 전용 요청을 직렬화합니다.

#### Parameters

##### request

[`ExternalAppRequest`](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppRequest/)

Provider가 선택한 action과 불투명한 입력입니다.

##### context

[`ExternalAppLaunchContext`](/api/staging/3.0.0/site-api/i18n/ko/ExternalApps/interfaces/ExternalAppLaunchContext/)

URL 접근 기능과 호출별 callback 인증정보입니다.

#### Returns

`string`

정확히 선언된 protocol을 사용하는 URL입니다.

#### Throws

앱별 입력이 잘못되거나 호스트 접근이 거부되면 예외입니다.

***

### onEvent()?

> `optional` **onEvent**(`value`, `requestId`): `boolean`

정의 위치: [packages/site-api/src/ExternalApps.ts:152](https://github.com/fabyday/kawaikara/blob/5170c4d/packages/site-api/src/ExternalApps.ts#L152)

인증된 앱별 이벤트 데이터를 검증합니다. 호스트는 payload의 의미를 해석하지 않습니다.

#### Parameters

##### value

`unknown`

호스트 전송 크기 제한을 거친 신뢰할 수 없는 디코딩 결과입니다.

##### requestId

`string`

호스트가 발급한 예상 요청 id입니다.

#### Returns

`boolean`

true면 정해진 중복 전달 유예 기간 후 callback을 종료합니다.

#### Throws

앱별 이벤트가 잘못되면 예외입니다.
